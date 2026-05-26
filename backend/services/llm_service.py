import json
import os
import re

from anthropic import AsyncAnthropic
from fastapi import HTTPException
from openai import AsyncOpenAI

from schemas import GenerateStoryRequest, RegenerateSectionRequest
from services.prompt_builder import (
    SYSTEM_PROMPT,
    build_full_story_prompt,
    build_regenerate_chapter_prompt,
    build_regenerate_ending_prompt,
    build_regenerate_title_prompt,
)


def _strip_markdown_fences(text: str) -> str:
    text = text.strip()
    match = re.search(r"```(?:json)?\s*([\s\S]*?)\s*```", text)
    if match:
        return match.group(1).strip()
    return text


def _parse_json_response(raw: str) -> dict:
    cleaned = _strip_markdown_fences(raw)
    try:
        return json.loads(cleaned)
    except json.JSONDecodeError as e:
        raise HTTPException(status_code=502, detail=f"Invalid JSON from LLM: {e}") from e


async def call_llm(prompt: str, system: str, model: str) -> str:
    try:
        if model.startswith("claude"):
            client = AsyncAnthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))
            response = await client.messages.create(
                model=model,
                max_tokens=8192,
                system=system,
                messages=[{"role": "user", "content": prompt}],
            )
            return response.content[0].text
        else:
            client = AsyncOpenAI(api_key=os.getenv("OPENAI_API_KEY"))
            response = await client.chat.completions.create(
                model=model,
                messages=[
                    {"role": "system", "content": system},
                    {"role": "user", "content": prompt},
                ],
                max_tokens=8192,
            )
            return response.choices[0].message.content or ""
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"LLM request failed: {e}") from e


async def generate_full_story(req: GenerateStoryRequest) -> dict:
    prompt = build_full_story_prompt(
        req.genre,
        req.character_name,
        req.character_description,
        req.setting,
        req.num_chapters,
    )
    raw = await call_llm(prompt, SYSTEM_PROMPT, req.model)
    return _parse_json_response(raw)


async def regenerate_section(req: RegenerateSectionRequest, story_context: dict) -> dict:
    model = req.model or story_context.get("model_used", "claude-3-5-sonnet-20241022")

    if req.section == "title":
        prompt = build_regenerate_title_prompt(story_context)
    elif req.section == "ending":
        prompt = build_regenerate_ending_prompt(story_context)
    elif req.section.startswith("chapter_"):
        try:
            chapter_num = int(req.section.split("_", 1)[1])
        except (IndexError, ValueError) as e:
            raise HTTPException(status_code=400, detail="Invalid section format") from e
        prompt = build_regenerate_chapter_prompt(story_context, chapter_num)
    else:
        raise HTTPException(status_code=400, detail=f"Unknown section: {req.section}")

    raw = await call_llm(prompt, SYSTEM_PROMPT, model)
    return _parse_json_response(raw)
