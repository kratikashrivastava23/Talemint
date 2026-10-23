# main.py
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
from uuid import uuid4
import time

# import generator functions and templates from your project
from generator import generate_text, mock_generate 
from templates import GENRE_TEMPLATES  # adjust name if your file uses a different export

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Simple in-memory session store (dev)
SESSIONS: Dict[str, Any] = {}


# Pydantic request/response models (match yours if different)
class StartRequest(BaseModel):
    genre: str
    title: Optional[str] = None
    seed_prompt: Optional[str] = None


class ContinueRequest(BaseModel):
    session_id: str
    choice_idx: Optional[int] = None
    extra_prompt: Optional[str] = None


class StoryResponse(BaseModel):
    session_id: str
    story_text: str
    choices: List[str]


@app.post("/start", response_model=StoryResponse)
def start_story(req: StartRequest):
    genre_key = (req.genre or "").lower()
    if genre_key not in GENRE_TEMPLATES:
        raise HTTPException(status_code=400, detail=f"Unknown genre: {req.genre}")

    session_id = str(uuid4())
    template = GENRE_TEMPLATES[genre_key]
    seed = req.seed_prompt or f"The story begins: {req.title or 'A new tale'}."
    story_so_far = seed

    # call generator with error handling so we return 502 instead of 500
    try:
        gen = generate_text(template.get("system_prompt", ""), story_so_far, "start", length_words=40, use_mock=False)
    except Exception as e:
        print("[start_story] generator error:", repr(e))
        raise HTTPException(status_code=502, detail=f"AI backend error: {e}")

    story_text = gen.get("text", "")
    choices = gen.get("choices", [])

    SESSIONS[session_id] = {
        "genre": genre_key,
        "story": story_text,
        "history": [{"text": story_text, "choices": choices}],
        "current_choices": choices,
        "created_at": time.time()
    }

    return StoryResponse(session_id=session_id, story_text=story_text, choices=choices)


@app.post("/continue", response_model=StoryResponse)
def continue_story(req: ContinueRequest):
    sid = req.session_id
    if sid not in SESSIONS:
        raise HTTPException(status_code=404, detail="session not found")
    session = SESSIONS[sid]
    genre_key = session["genre"]
    template = GENRE_TEMPLATES[genre_key]

    # build the prompt from the last story + user extra prompt or chosen option
    last_text = session.get("story", "")
    chosen_text = ""
    if req.choice_idx is not None:
        choices = session.get("current_choices", [])
        if 0 <= req.choice_idx < len(choices):
            chosen_text = choices[req.choice_idx]
    if req.extra_prompt:
        chosen_text = (chosen_text + " " + req.extra_prompt).strip() if chosen_text else req.extra_prompt

    story_so_far = last_text + "\n\nUser choice: " + (chosen_text or "continue")

    try:
        gen = generate_text(template.get("system_prompt", ""), story_so_far, "continue", length_words=40, use_mock=False)
    except Exception as e:
        print("[continue_story] generator error:", repr(e))
        raise HTTPException(status_code=502, detail=f"AI backend error: {e}")

    story_text = gen.get("text", "")
    choices = gen.get("choices", [])

    # update session
    session["story"] = story_text
    session["history"].append({"text": story_text, "choices": choices})
    session["current_choices"] = choices

    return StoryResponse(session_id=sid, story_text=story_text, choices=choices)


@app.post("/restart", response_model=StoryResponse)
def restart_story(req: StartRequest):
    # reuse start logic but keep same session id semantics (or create new)
    # here we create a new session to be simple
    return start_story(req)


# optional health endpoint
@app.get("/health")
def health():
    return {"status": "ok", "time": time.time()}
