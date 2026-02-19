from pydantic import BaseModel, ConfigDict


class PdfResponse(BaseModel):
    id: str
    title: str
    page_count: int | None

    model_config = ConfigDict(from_attributes=True)


class FetchScheduleInput(BaseModel):
    url: str


class ScheduleEvent(BaseModel):
    title: str
    start: str
    end: str
    date: str


class ScheduleResponse(BaseModel):
    id: str
    url: str

    model_config = ConfigDict(from_attributes=True)
