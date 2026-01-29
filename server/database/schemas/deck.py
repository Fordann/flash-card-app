from pydantic import BaseModel, ConfigDict


class DeckBase(BaseModel):
    name: str
    description: str | None = None
    is_public: bool = False


class DeckCreate(DeckBase):
    #user_id: int
    pass


class DeckCreateFromPrompt(BaseModel):
    prompt: str
    currentKnowledge: str
    objectiveLevel: str
    

class DeckUpdate(BaseModel):
    name: str | None = None
    prompt: str | None = None
    is_public: bool | None = None


class DeckResponse(DeckBase):
    id: str
    #user_id: str

    model_config = ConfigDict(from_attributes=True)
