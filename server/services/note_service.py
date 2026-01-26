from sqlalchemy import select
from sqlalchemy.orm import Session
from database.models.Note import Note
from database.schemas.note import NoteCreate, NoteUpdate, NoteResponse


def create_note(input: NoteCreate, db: Session) -> Note:
    note = Note(
        deck_id=input.deck_id,
        content=input.content,
        hint=input.hint,
        media_url_front=input.media_url_front,
        media_url_back=input.media_url_back
    )
    db.add(note)
    db.commit()
    db.refresh(note)
    return note


def get_note_by_id(note_id: int, db: Session) -> Note:
    return db.get(Note, note_id)


def get_all_notes(db: Session) -> list[NoteResponse]:
    stmt = select(Note)
    notes = db.scalars(stmt).all()
    return [NoteResponse.model_validate(note) for note in notes]


def get_deck_notes(deck_id: int, db: Session) -> list[NoteResponse]:
    stmt = select(Note).where(Note.deck_id == deck_id)
    notes = db.scalars(stmt).all()
    return [NoteResponse.model_validate(note) for note in notes]


def update_note(note_id: int, input: NoteUpdate, db: Session) -> Note:
    note = db.get(Note, note_id)

    if not note:
        return None
    
    for key, value in input.model_dump(exclude_unset=True).items():
        setattr(note, key, value)

    db.commit()
    db.refresh(note)
    return note
    

def delete_note(note_id: int, db: Session) -> bool:
    note = db.get(Note, note_id)

    if not note:
        return False
    
    db.delete(note)
    db.commit()
    return True
