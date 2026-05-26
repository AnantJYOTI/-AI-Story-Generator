from datetime import datetime

from pydantic import BaseModel, Field


class GenerateStoryRequest(BaseModel):
    genre: str
    character_name: str
    character_description: str
    setting: str
    num_chapters: int = Field(default=3, ge=2, le=6)
    model: str = "claude-3-5-sonnet-20241022"


class RegenerateSectionRequest(BaseModel):
    story_id: int
    section: str
    model: str | None = None


class ChapterOut(BaseModel):
    id: int
    story_id: int
    chapter_number: int
    chapter_title: str
    content: str
    is_ending: bool
    regeneration_count: int

    model_config = {"from_attributes": True}


class StoryOut(BaseModel):
    id: int
    title: str
    genre: str
    character_name: str
    character_description: str
    setting: str
    model_used: str
    total_chapters: int
    chapters: list[ChapterOut]
    created_at: datetime

    model_config = {"from_attributes": True}


class StoryListItem(BaseModel):
    id: int
    title: str
    genre: str
    character_name: str
    setting: str
    total_chapters: int
    created_at: datetime

    model_config = {"from_attributes": True}
