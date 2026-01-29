from pydantic import BaseModel, ConfigDict
from database.enums import DirectionEnum, StatusEnum
from database.schemas.note import NoteContent, NoteResponse

class CardBase(BaseModel):
    direction: DirectionEnum = DirectionEnum.F_TO_B
    status: StatusEnum = StatusEnum.NEW


class CardCreateFromNote(CardBase):
    note_id: str
    #user_id: str


class CardCreateFromContent(CardBase):
    content: NoteContent
    deck_id: str


class CardUpdate(BaseModel):  
    direction: DirectionEnum | None = None
    status: StatusEnum | None = None


class CardResponse(CardBase):
    id: str
    note: NoteResponse
    #user_id: str

    model_config = ConfigDict(from_attributes=True)