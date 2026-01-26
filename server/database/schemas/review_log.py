from pydantic import BaseModel, ConfigDict, Field
from datetime import datetime


class ReviewLogBase(BaseModel):
    rating: int = Field(ge=1, le=4)
    review_date: datetime
    time_spent_ms: int


class ReviewLogCreate(ReviewLogBase):
    card_id: int


class ReviewLogUpdate(BaseModel):
    rating: int | None = Field(default=None, ge=1, le=4)
    review_date: datetime | None = None
    time_spent_ms: int | None = None


class ReviewLogResponse(ReviewLogBase):
    id: int
    card_id: int
    
    model_config = ConfigDict(from_attributes=True)
