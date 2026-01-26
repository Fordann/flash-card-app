

from sqlalchemy import select
from sqlalchemy.orm import Session
from database.models.Card import Card
from database.schemas.card import CardCreate, CardUpdate, CardResponse
from ai.claude import generate_card_content_from_word

def create_card_from_single_word(input: str, db: Session) -> Card:
    # Note: Adapter selon votre schéma Card (note_id, user_id, direction, status)
    content = generate_card_content_from_word(input)
    card = Card(
        note_id=1,  # TODO: À remplacer par une vraie note
        user_id=1,  # TODO: À remplacer par le vrai user
        direction="F_TO_B",
        status="NEW"
    )
    db.add(card)
    db.commit()
    db.refresh(card)
    return card

def create_card_from_content(input: CardCreate, db: Session) -> Card:
    card = Card(
        note_id=input.note_id,
        user_id=input.user_id,
        direction=input.direction,
        status=input.status
    )
    db.add(card)
    db.commit()
    db.refresh(card)
    return card

def get_all_cards(db: Session) -> list[CardResponse]:
    stmt = select(Card)
    cards = db.scalars(stmt).all()
    return [CardResponse.model_validate(card) for card in cards]

def update_card(card_id: int, input: CardUpdate, db: Session) -> Card:
    card = db.get(Card, card_id)

    if not card:
        return None
    
    for key, value in input.model_dump(exclude_unset=True).items():
        setattr(card, key, value)

    db.commit()
    db.refresh(card)
    return card
    
def delete_card(card_id: int, db: Session):
    card = db.get(Card, card_id)

    if not card:
        return False
    
    db.delete(card)
    db.commit()
    return True

