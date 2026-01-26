from fastapi import APIRouter, Response, Depends, HTTPException
from sqlalchemy.orm import Session
from database.schemas.card import CardCreate, CardUpdate, CardResponse
from database import get_db
from services.card_service import (
    create_card_from_single_word, 
    create_card_from_content, 
    delete_card, 
    get_all_cards as get_all_cards_from_db
)

router = APIRouter(prefix="/cards", tags=["cards"])

@router.post("/single_word", response_model=CardResponse, status_code=201)
async def create_card(input: str, db: Session = Depends(get_db)) -> CardResponse:
    return create_card_from_single_word(input, db)


@router.post("/all_content", response_model=CardResponse, status_code=201)
async def create_card(input: CardCreate, db: Session = Depends(get_db)) -> CardResponse:
    return create_card_from_content(input, db)


@router.get("/", response_model=list[CardResponse])
def get_all_cards(db: Session = Depends(get_db)) -> list[CardResponse]:
    return get_all_cards_from_db(db)


@router.patch("/{card_id}", response_model=CardResponse)
async def update_card(input: CardUpdate, db: Session = Depends(get_db)) -> CardResponse:
    card = update_card(input, db)
    if not card:
        raise HTTPException(status_code=404, detail="Card not found")
    return card


@router.delete("/cards/{card_id}", status_code=204)
def delete(card_id: int, db: Session = Depends(get_db)):
    if not delete_card(card_id, db):
        raise HTTPException(404, detail="Card not found")
