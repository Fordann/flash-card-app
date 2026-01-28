from pydantic import BaseModel, ConfigDict

class NoteContent(BaseModel):
    front: str
    back: str


class NoteBase(BaseModel):
    content: NoteContent
    hint: str | None = None
    media_url_front: str | None = None
    media_url_back: str | None = None


class NoteCreate(NoteBase):
    deck_id: str


class NoteUpdate(BaseModel):
    content: dict | None = None
    hint: str | None = None
    media_url_front: str | None = None
    media_url_back: str | None = None


class NoteResponse(NoteBase):
    id: str
    deck_id: str

    model_config = ConfigDict(from_attributes=True)
