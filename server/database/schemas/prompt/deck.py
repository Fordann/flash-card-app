from pydantic import BaseModel, Field
from typing import Literal


class Meta(BaseModel):
    name: str
    description: str
    context: str
    objective: str


class LevelScale(BaseModel):
    level: Literal[1, 2, 3, 4, 5]
    label: str
    description: str


class Profile(BaseModel):
    current_level: Literal[1, 2, 3, 4, 5]
    justification: str


class Objective(BaseModel):
    target_level: Literal[1, 2, 3, 4, 5]
    justification: str


class Card(BaseModel):
    question: str
    answer: str = Field(..., max_length=50)


class DeckPromptResponse(BaseModel):
    meta: Meta
    scale: list[LevelScale] = Field(..., min_length=5, max_length=5)
    profile: Profile
    objective: Objective
    deck: list[Card] = Field(..., min_length=1)