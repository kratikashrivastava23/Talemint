from pydantic import BaseModel
from typing import List, Optional

class StartRequest(BaseModel):
    genre: str
    title: Optional[str] = None
    seed_prompt: Optional[str] = None

class ContinueRequest(BaseModel):
    session_id: str
    choice_index: int
    extra_input: Optional[str] = None

class RestartRequest(BaseModel):
    session_id: str

class StoryResponse(BaseModel):
    session_id: str
    story_text: str
    choices: List[str]
    metadata: Optional[dict] = None
