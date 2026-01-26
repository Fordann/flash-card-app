from pydantic import BaseModel, ConfigDict


class NoteBase(BaseModel):
    content: dict
    hint: str | None = None
    media_url_front: str | None = None
    media_url_back: str | None = None


class NoteCreate(NoteBase):
    deck_id: int


class NoteUpdate(BaseModel):
    content: dict | None = None
    hint: str | None = None
    media_url_front: str | None = None
    media_url_back: str | None = None


class NoteResponse(NoteBase):
    id: int
    deck_id: int
    
    model_config = ConfigDict(from_attributes=True)
