from fastapi import APIRouter, Response, Depends, HTTPException
from sqlalchemy.orm import Session
from database.schemas.card import CardCreateFromContent, CardCreateFromNote, CardUpdate, CardResponse
from database import get_db
from services.card_service import (
    create_card_AI_generated, 
    create_card_from_content, 
    create_card_from_note,
    delete_card, 
    update_card,
    get_all_cards_from_deck
)

router = APIRouter(prefix="/cards", tags=["cards"])

@router.post("/single_word", response_model=CardResponse, status_code=201)
async def create_card_ai_route(input: str, db: Session = Depends(get_db)) -> CardResponse:
    return create_card_AI_generated(input, db)


@router.post("/all_content", response_model=CardResponse, status_code=201)
async def create_card_from_content_route(input: CardCreateFromContent, db: Session = Depends(get_db)) -> CardResponse:
    return create_card_from_content(input, db)


@router.post("/notes/{note_id}", response_model=CardResponse, status_code=201)
async def create_card_from_note_route(input: CardCreateFromNote, db: Session = Depends(get_db)) -> CardResponse:
    return create_card_from_note(input, db)

@router.get("/deck/{deck_id}", response_model=list[CardResponse])
def get_all_cards_from_deck_route(deck_id: str, db: Session = Depends(get_db)) -> list[CardResponse]:
    return get_all_cards_from_deck(deck_id, db)


@router.patch("/{card_id}", response_model=CardResponse)
async def update_card_route(input: CardUpdate, db: Session = Depends(get_db)) -> CardResponse:
    card = update_card(input, db)
    if not card:
        raise HTTPException(status_code=404, detail="Card not found")
    return card


@router.delete("/{card_id}", status_code=204)
def delete_card_route(card_id: str, db: Session = Depends(get_db)):
    if not delete_card(card_id, db):
        raise HTTPException(404, detail="Card not found")
