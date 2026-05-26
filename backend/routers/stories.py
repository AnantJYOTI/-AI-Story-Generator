from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import delete, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from database import get_db
from models import Story
from schemas import StoryListItem, StoryOut

router = APIRouter(prefix="/api/stories", tags=["stories"])


@router.get("/", response_model=list[StoryListItem])
async def list_stories(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(Story).order_by(Story.created_at.desc())
    )
    stories = result.scalars().all()
    return [StoryListItem.model_validate(s) for s in stories]


@router.get("/{story_id}", response_model=StoryOut)
async def get_story(story_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(Story)
        .options(selectinload(Story.chapters))
        .where(Story.id == story_id)
    )
    story = result.scalar_one_or_none()
    if not story:
        raise HTTPException(status_code=404, detail="Story not found")
    story.chapters = sorted(story.chapters, key=lambda c: c.chapter_number)
    return StoryOut.model_validate(story)


@router.delete("/{story_id}", status_code=204)
async def delete_story(story_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Story).where(Story.id == story_id))
    story = result.scalar_one_or_none()
    if not story:
        raise HTTPException(status_code=404, detail="Story not found")
    await db.execute(delete(Story).where(Story.id == story_id))
