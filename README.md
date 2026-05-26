# StoryForge

AI-powered story generator with multi-chapter narratives, section-by-section regeneration, and a saved story library.

## Stack

- **Frontend:** React 18, Vite, TypeScript, TailwindCSS, Zustand
- **Backend:** FastAPI, SQLAlchemy (async), SQLite (aiosqlite)
- **LLM:** Anthropic Claude (primary), OpenAI GPT-4o (fallback)

## Features

- Generate 2–4 chapter stories with a custom ending
- Regenerate individual sections (title, chapters, ending) without rewriting the whole story
- Dark literary UI with genre cards, loading animations, and library view
- Persistent storage in SQLite

## Project Structure

```
storyforge/
├── backend/          # FastAPI API
├── frontend/         # React SPA
├── .gitignore
└── README.md
```

## Quick Start

### Backend

```bash
cd backend
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt
cp .env.example .env   # add your API keys
uvicorn main:app --reload --port 8000
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173)

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description |
|----------|-------------|
| `ANTHROPIC_API_KEY` | Anthropic API key for Claude models |
| `OPENAI_API_KEY` | OpenAI API key for GPT models |
| `DATABASE_URL` | SQLite async URL (default: `sqlite+aiosqlite:///./storyforge.db`) |
| `CORS_ORIGINS` | Allowed frontend origin (default: `http://localhost:5173`) |
| `DEFAULT_MODEL` | Default LLM model ID |

### Frontend (`frontend/.env`)

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Backend URL (leave empty to use Vite proxy) |

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Health check |
| POST | `/api/generate/story` | Generate a new story |
| POST | `/api/generate/regenerate` | Regenerate a section |
| GET | `/api/stories/` | List all stories |
| GET | `/api/stories/{id}` | Get story with chapters |
| DELETE | `/api/stories/{id}` | Delete a story |

## License

MIT
