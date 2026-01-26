from pydantic import BaseModel, ConfigDict
from database.enums import DirectionEnum, StatusEnum

class CardBase(BaseModel):
    direction: DirectionEnum
    status: StatusEnum = StatusEnum.NEW


class CardCreate(CardBase):
    note_id: int
    user_id: int


class CardUpdate(BaseModel):  
    direction: DirectionEnum | None = None
    status: StatusEnum | None = None


class CardResponse(CardBase):
    id: int
    note_id: int
    user_id: int
    
    model_config = ConfigDict(from_attributes=True)