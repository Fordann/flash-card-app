import requests
from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from database import get_db
from database.models.Schedule import Schedule
from database.schemas.pdf import FetchScheduleInput, ScheduleEvent, ScheduleResponse
from services.schedule_service import parse_ics, filter_week_events

router = APIRouter(prefix="/schedule", tags=["schedule"])


@router.post("/import", response_model=ScheduleResponse, status_code=201)
def import_schedule(input: FetchScheduleInput, db: Session = Depends(get_db)):
    try:
        response = requests.get(input.url, timeout=10)
        response.raise_for_status()
    except requests.RequestException as e:
        raise HTTPException(status_code=400, detail=f"Failed to fetch calendar: {str(e)}")

    try:
        events = parse_ics(response.content)
    except Exception as e:
        raise HTTPException(status_code=422, detail=f"Invalid iCal format: {str(e)}")

    existing = db.query(Schedule).first()
    if existing:
        existing.url = input.url
        existing.events = events
        db.commit()
        db.refresh(existing)
        return ScheduleResponse.model_validate(existing)

    schedule = Schedule(url=input.url, events=events)
    db.add(schedule)
    db.commit()
    db.refresh(schedule)
    return ScheduleResponse.model_validate(schedule)


@router.get("/", response_model=ScheduleResponse | None)
def get_schedule(db: Session = Depends(get_db)):
    schedule = db.query(Schedule).first()
    if not schedule:
        return None
    return ScheduleResponse.model_validate(schedule)


@router.get("/week", response_model=list[ScheduleEvent])
def get_week_events(week_start: str, db: Session = Depends(get_db)):
    schedule = db.query(Schedule).first()
    if not schedule:
        raise HTTPException(status_code=404, detail="No schedule imported")

    try:
        return filter_week_events(schedule.events, week_start)
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid date format, expected YYYY-MM-DD")
