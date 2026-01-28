from pydantic import BaseModel, ConfigDict


class DeckBase(BaseModel):
    name: str
    description: str | None = None
    is_public: bool = False


class DeckCreate(DeckBase):
    #user_id: int
    pass


class DeckUpdate(BaseModel):
    name: str | None = None
    description: str | None = None
    is_public: bool | None = None


class DeckResponse(DeckBase):
    id: str
    #user_id: str

    model_config = ConfigDict(from_attributes=True)
