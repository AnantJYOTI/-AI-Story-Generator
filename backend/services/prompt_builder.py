SYSTEM_PROMPT = (
    "You are a creative fiction writer. Write vivid, engaging stories. "
    "Always respond in valid JSON only — no markdown, no preamble."
)


def _context_block(genre: str, character_name: str, character_description: str, setting: str) -> str:
    return (
        f"Genre: {genre}\n"
        f"Character Name: {character_name}\n"
        f"Character Description: {character_description}\n"
        f"Setting: {setting}"
    )


def build_full_story_prompt(
    genre: str,
    character_name: str,
    character_description: str,
    setting: str,
    num_chapters: int,
) -> str:
    context = _context_block(genre, character_name, character_description, setting)
    return f"""Write a complete short story with the following details:

{context}

Number of chapters (excluding ending): {num_chapters}

Respond with valid JSON only in this exact structure:
{{
  "title": "Story title here",
  "chapters": [
    {{"chapter_number": 1, "chapter_title": "...", "content": "..."}},
    ...
  ],
  "ending": {{"chapter_title": "...", "content": "..."}}
}}

Requirements:
- Each chapter content: 150-250 words
- Ending content: 100-150 words
- chapter_number values must be 1 through {num_chapters}
- Maintain narrative continuity across all chapters"""


def build_regenerate_title_prompt(story_context: dict) -> str:
    context = _context_block(
        story_context["genre"],
        story_context["character_name"],
        story_context["character_description"],
        story_context["setting"],
    )
    chapters_summary = _chapters_summary(story_context.get("chapters", []))
    return f"""Regenerate only the story title. Keep it fitting the existing story.

{context}

Current title: {story_context.get("title", "")}

Existing story content summary:
{chapters_summary}

Respond with valid JSON only: {{"title": "new title here"}}"""


def build_regenerate_chapter_prompt(story_context: dict, chapter_number: int) -> str:
    context = _context_block(
        story_context["genre"],
        story_context["character_name"],
        story_context["character_description"],
        story_context["setting"],
    )
    chapters_summary = _chapters_summary(story_context.get("chapters", []))
    return f"""Regenerate only chapter {chapter_number}. Maintain story continuity with all other chapters.

{context}

Story title: {story_context.get("title", "")}

All chapters for context:
{chapters_summary}

Respond with valid JSON only:
{{"chapter_title": "...", "content": "..."}}

Requirements:
- Content: 150-250 words
- Do not rewrite other chapters — only this chapter"""


def build_regenerate_ending_prompt(story_context: dict) -> str:
    context = _context_block(
        story_context["genre"],
        story_context["character_name"],
        story_context["character_description"],
        story_context["setting"],
    )
    chapters_summary = _chapters_summary(story_context.get("chapters", []))
    return f"""Regenerate only the story ending. Maintain continuity with all preceding chapters.

{context}

Story title: {story_context.get("title", "")}

All chapters for context:
{chapters_summary}

Respond with valid JSON only:
{{"chapter_title": "...", "content": "..."}}

Requirements:
- Content: 100-150 words
- Provide a satisfying conclusion"""


def _chapters_summary(chapters: list[dict]) -> str:
    lines = []
    for ch in sorted(chapters, key=lambda c: c.get("chapter_number", 0)):
        label = "ENDING" if ch.get("is_ending") else f"Chapter {ch.get('chapter_number')}"
        lines.append(
            f"{label}: {ch.get('chapter_title', '')}\n"
            f"{ch.get('content', '')[:300]}..."
        )
    return "\n\n".join(lines) if lines else "(no chapters yet)"
