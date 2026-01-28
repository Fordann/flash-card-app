from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database.schemas.note import NoteCreate, NoteUpdate, NoteResponse
from database import get_db
from services.note_service import (
    create_note,
    get_note_by_id,
    get_all_notes,
    get_deck_notes,
    update_note,
    delete_note
)

router = APIRouter(prefix="/notes", tags=["notes"])

@router.post("/", response_model=NoteResponse, status_code=201)
def create_note_route(input: NoteCreate, db: Session = Depends(get_db)) -> NoteResponse:
    note = create_note(input, db)
    return NoteResponse.model_validate(note)


@router.get("/", response_model=list[NoteResponse])
def list_notes(db: Session = Depends(get_db)) -> list[NoteResponse]:
    return get_all_notes(db)


@router.get("/deck/{deck_id}", response_model=list[NoteResponse])
def get_deck_notes_route(deck_id: str, db: Session = Depends(get_db)) -> list[NoteResponse]:
    return get_deck_notes(deck_id, db)


@router.get("/{note_id}", response_model=NoteResponse)
def get_note(note_id: str, db: Session = Depends(get_db)) -> NoteResponse:
    note = get_note_by_id(note_id, db)
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")
    return NoteResponse.model_validate(note)


@router.patch("/{note_id}", response_model=NoteResponse)
def update_note_route(note_id: str, input: NoteUpdate, db: Session = Depends(get_db)) -> NoteResponse:
    note = update_note(note_id, input, db)
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")
    return NoteResponse.model_validate(note)


@router.delete("/{note_id}", status_code=204)
def delete_note_route(note_id: str, db: Session = Depends(get_db)):
    if not delete_note(note_id, db):
        raise HTTPException(status_code=404, detail="Note not found")
