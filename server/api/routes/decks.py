from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database.schemas.deck import DeckCreate, DeckCreateFromPrompt, DeckUpdate, DeckResponse
from database import get_db
from services.deck_service import (
    create_empty_deck,
    create_deck_from_prompt,
    get_deck_by_id,
    get_all_decks,
    #get_user_decks,
    update_deck,
    delete_deck
)

router = APIRouter(prefix="/decks", tags=["decks"])

@router.post("/", response_model=DeckResponse, status_code=201)
def create_empty_deck_route(input: DeckCreate, db: Session = Depends(get_db)) -> DeckResponse:
    deck = create_empty_deck(input, db)
    return DeckResponse.model_validate(deck)


@router.post("/prompt", response_model=DeckResponse, status_code=201)
def create_deck_from_prompt_route(input: DeckCreateFromPrompt, db: Session = Depends(get_db)) -> DeckResponse:
    deck = create_deck_from_prompt(input, db)
    return DeckResponse.model_validate(deck)


@router.get("/", response_model=list[DeckResponse])
def list_decks(db: Session = Depends(get_db)) -> list[DeckResponse]:
    return get_all_decks(db)


"""#TODO
@router.get("/user/{user_id}", response_model=list[DeckResponse])
def get_user_decks_route(user_id: str, db: Session = Depends(get_db)) -> list[DeckResponse]:
    return get_user_decks(user_id, db)"""


@router.get("/{deck_id}", response_model=DeckResponse)
def get_deck(deck_id: str, db: Session = Depends(get_db)) -> DeckResponse:
    deck = get_deck_by_id(deck_id, db)
    if not deck:
        raise HTTPException(status_code=404, detail="Deck not found")
    return DeckResponse.model_validate(deck)


@router.patch("/{deck_id}", response_model=DeckResponse)
def update_deck_route(deck_id: str, input: DeckUpdate, db: Session = Depends(get_db)) -> DeckResponse:
    deck = update_deck(deck_id, input, db)
    if not deck:
        raise HTTPException(status_code=404, detail="Deck not found")
    return DeckResponse.model_validate(deck)


@router.delete("/{deck_id}", status_code=204)
def delete_deck_route(deck_id: str, db: Session = Depends(get_db)):
    if not delete_deck(deck_id, db):
        raise HTTPException(status_code=404, detail="Deck not found")
