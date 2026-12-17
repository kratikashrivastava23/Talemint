# TaleMint — AI-Powered Interactive Storytelling

TaleMint is a full-stack generative AI application that creates interactive, choice-driven stories using a locally hosted large language model. Readers select a genre, enter a title and optionally provide a starting prompt, then influence the next scene by choosing from generated options.

Built as a collaborative academic project, with my contribution focused on backend development, REST API integration, prompt design and session management.

## Features

- Five genres: fantasy, comedy, romance, thriller and mystery.
- Custom story titles and optional seed prompts.
- LLM-generated scenes and interactive choices.
- Choice-based story continuation using session IDs.
- Genre-specific prompt templates and regex-based choice extraction.
- Local inference through Ollama using Phi-3 Mini.
- Mock generation fallback for local development when inference fails.
- React interface with loading states and basic error handling.

## Technology stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, Tailwind CSS, React Router, Lucide React |
| Backend | Python, FastAPI, Pydantic, Requests, Uvicorn |
| Generative AI | Ollama, Phi-3 Mini |
| State management | React state, UUID-based in-memory backend sessions |

## Architecture

```mermaid
flowchart LR
    U[Reader] --> F[React frontend]
    F -->|REST API| B[FastAPI backend]
    B --> S[(In-memory sessions)]
    B --> P[Genre prompts and story context]
    P --> O[Ollama / Phi-3 Mini]
    O --> G[Story and choice extraction]
    G --> B
    B -->|JSON response| F
```

## Project structure

```text
Talemint/
├── backend/
│   ├── main.py             # REST API and session management
│   ├── generator.py        # Ollama inference and choice extraction
│   ├── templates.py        # Genre-specific prompts
│   ├── models.py           # Additional schema definitions (currently unused)
│   └── requirements.txt
└── frontend/
    ├── public/             # Static assets
    ├── src/
    │   ├── components/     # Welcome, Genre, StoryCreation, StoryDisplay
    │   ├── api.js          # Backend API client
    │   ├── App.jsx         # Application routing
    │   ├── index.css
    │   └── main.jsx
    ├── package.json
    ├── package-lock.json
    └── vite.config.js
```

## Local setup

The following instructions are based on the repository configuration. They have not been re-tested on a clean environment during this documentation update.

### Prerequisites

- Python 3.10 or newer (a suggested starting version; exact compatibility has not been re-tested).
- Node.js 22.12+ or a compatible newer release, and npm.
- Git and [Ollama](https://ollama.com/).

### 1. Clone the repository

```bash
git clone https://github.com/kratikashrivastava23/Talemint.git
cd Talemint
```

### 2. Configure Ollama

Install Ollama and download the model:

```bash
ollama pull phi3:mini
```

Ensure the Ollama service is running at `http://localhost:11434`. If it is not already running, use `ollama serve` in a separate terminal.

### 3. Start the backend (Windows PowerShell)

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

API documentation: http://localhost:8000/docs

### 4. Start the frontend

From the repository root, open a separate terminal:

```bash
cd frontend
npm ci
npm run dev
```

Open http://localhost:5173 (or the URL printed by Vite; the backend also allows port 5174).

## API reference

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/health` | Backend health check |
| POST | `/start` | Create a story session |
| POST | `/continue` | Generate the next scene based on a reader choice |
| POST | `/restart` | Start a new story session |

Example `/start` request:

```json
{
  "genre": "fantasy",
  "title": "The Forgotten Kingdom",
  "seed_prompt": "A young explorer discovers a mysterious map."
}
```

Example `/continue` request (replace the session ID with the value returned by `/start`):

```json
{
  "session_id": "your-session-id",
  "choice_idx": 0
}
```

The story endpoints return `session_id`, `story_text` and `choices`. Choice indices are zero-based. The backend also accepts an optional `extra_prompt` for continuation. The restart endpoint accepts the same request fields as start and creates a new session.

## Current limitations and future improvements

- Sessions are stored in memory and are lost when the backend restarts.
- The continuation prompt uses the latest scene, rather than the full story history; long-term narrative consistency is limited.
- LLM generation can be slow depending on hardware. If inference fails, the current implementation returns mock output without a dedicated response flag.
- The frontend displays the latest scene rather than a full narrative transcript.
- Prompt length and choice-count instructions need to be made consistent. Request validation and schema organization could also be improved.
- Conditional React hooks in the story display component should be addressed before further development.
- Local development URLs are hardcoded. Automated tests and deployment are not included in this documentation update.

## Project status

Academic prototype. This repository has undergone a static code and documentation review; end-to-end functionality has not been re-verified on the current laptop. No production-readiness or performance claims are made.
