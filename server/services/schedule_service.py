from icalendar import Calendar
from datetime import datetime, timedelta
import pytz


def parse_ics(content: bytes) -> list[dict]:
    cal = Calendar.from_ical(content)
    events = []
    for component in cal.walk():
        if component.name != "VEVENT":
            continue

        summary = str(component.get("SUMMARY", "No title"))
        dtstart = component.get("DTSTART").dt
        dtend = component.get("DTEND").dt

        if not isinstance(dtstart, datetime):
            dtstart = datetime.combine(dtstart, datetime.min.time())
        if not isinstance(dtend, datetime):
            dtend = datetime.combine(dtend, datetime.min.time())

        if dtstart.tzinfo:
            dtstart = dtstart.astimezone(pytz.utc).replace(tzinfo=None)
        if dtend.tzinfo:
            dtend = dtend.astimezone(pytz.utc).replace(tzinfo=None)

        events.append({
            "title": summary,
            "start": dtstart.strftime("%H:%M"),
            "end": dtend.strftime("%H:%M"),
            "date": dtstart.strftime("%Y-%m-%d"),
        })
    return events


def filter_week_events(events: list[dict], week_start: str) -> list[dict]:
    monday = datetime.strptime(week_start, "%Y-%m-%d").date()
    week_dates = {str(monday + timedelta(days=i)) for i in range(6)}
    return [e for e in events if e["date"] in week_dates]
