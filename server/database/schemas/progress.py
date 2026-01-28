from pydantic import BaseModel, ConfigDict
from datetime import date


class ProgressBase(BaseModel):
    easiness_factor: float = 2.5
    interval: int = 0
    repetitions: int = 0
    next_review_date: date


class ProgressCreate(ProgressBase):
    card_id: str


class ProgressUpdate(BaseModel):
    easiness_factor: float | None = None
    interval: int | None = None
    repetitions: int | None = None
    next_review_date: date | None = None


class ProgressResponse(ProgressBase):
    id: str
    card_id: str

    model_config = ConfigDict(from_attributes=True)
