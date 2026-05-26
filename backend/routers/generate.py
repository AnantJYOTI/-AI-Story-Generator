from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from database import get_db
from models import Chapter, Story
from schemas import (
    GenerateStoryRequest,
    RegenerateSectionRequest,
    StoryOut,
)
from services import llm_service

router = APIRouter(prefix="/api/generate", tags=["generate"])


def _story_to_out(story: Story) -> StoryOut:
    story.chapters = sorted(story.chapters, key=lambda c: c.chapter_number)
    return StoryOut.model_validate(story)


def _build_story_context(story: Story) -> dict:
    return {
        "title": story.title,
        "genre": story.genre,
        "character_name": story.character_name,
        "character_description": story.character_description,
        "setting": story.setting,
        "model_used": story.model_used,
        "chapters": [
            {
                "chapter_number": ch.chapter_number,
                "chapter_title": ch.chapter_title,
                "content": ch.content,
                "is_ending": ch.is_ending,
            }
            for ch in sorted(story.chapters, key=lambda c: c.chapter_number)
        ],
    }


@router.post("/story", response_model=StoryOut)
async def generate_story(req: GenerateStoryRequest, db: AsyncSession = Depends(get_db)):
    result = await llm_service.generate_full_story(req)

    story = Story(
        title=result["title"],
        genre=req.genre,
        character_name=req.character_name,
        character_description=req.character_description,
        setting=req.setting,
        model_used=req.model,
        total_chapters=req.num_chapters,
    )
    db.add(story)
    await db.flush()

    for ch in result.get("chapters", []):
        chapter = Chapter(
            story_id=story.id,
            chapter_number=ch["chapter_number"],
            chapter_title=ch["chapter_title"],
            content=ch["content"],
            is_ending=False,
        )
        db.add(chapter)

    ending = result.get("ending", {})
    ending_chapter = Chapter(
        story_id=story.id,
        chapter_number=req.num_chapters + 1,
        chapter_title=ending.get("chapter_title", "The End"),
        content=ending.get("content", ""),
        is_ending=True,
    )
    db.add(ending_chapter)
    await db.flush()

    result_query = await db.execute(
        select(Story).options(selectinload(Story.chapters)).where(Story.id == story.id)
    )
    story = result_query.scalar_one()
    return _story_to_out(story)


@router.post("/regenerate", response_model=StoryOut)
async def regenerate_section(
    req: RegenerateSectionRequest, db: AsyncSession = Depends(get_db)
):
    result_query = await db.execute(
        select(Story)
        .options(selectinload(Story.chapters))
        .where(Story.id == req.story_id)
    )
    story = result_query.scalar_one_or_none()
    if not story:
        raise HTTPException(status_code=404, detail="Story not found")

    story_context = _build_story_context(story)
    result = await llm_service.regenerate_section(req, story_context)
    model = req.model or story.model_used

    if req.section == "title":
        story.title = result["title"]
    elif req.section == "ending":
        ending_ch = next((c for c in story.chapters if c.is_ending), None)
        if not ending_ch:
            raise HTTPException(status_code=404, detail="Ending chapter not found")
        ending_ch.chapter_title = result["chapter_title"]
        ending_ch.content = result["content"]
        ending_ch.regeneration_count += 1
    elif req.section.startswith("chapter_"):
        try:
            chapter_num = int(req.section.split("_", 1)[1])
        except (IndexError, ValueError) as e:
            raise HTTPException(status_code=400, detail="Invalid section format") from e
        chapter = next(
            (c for c in story.chapters if c.chapter_number == chapter_num and not c.is_ending),
            None,
        )
        if not chapter:
            raise HTTPException(status_code=404, detail=f"Chapter {chapter_num} not found")
        chapter.chapter_title = result["chapter_title"]
        chapter.content = result["content"]
        chapter.regeneration_count += 1
    else:
        raise HTTPException(status_code=400, detail=f"Unknown section: {req.section}")

    story.model_used = model
    story.updated_at = datetime.utcnow()
    await db.flush()

    result_query = await db.execute(
        select(Story).options(selectinload(Story.chapters)).where(Story.id == story.id)
    )
    story = result_query.scalar_one()
    return _story_to_out(story)
