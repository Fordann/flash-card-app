

from sqlalchemy import select
from sqlalchemy.orm import Session, joinedload
from database.models.Card import Card
from database.schemas.card import CardCreateFromNote, CardUpdate, CardResponse, CardCreateFromContent
from ai.claude import create_card_AI_generated
from database.models.Note import Note

"""#TODO modifier le type de content pour match le type de note.content
def create_card_AI_generated(input: str, db: Session) -> Card:
    content = create_card_AI_generated(input)

    note = Note(
        ...
    )
    db.add(note)
    db.flush()

    card = Card(
        note_id=1,  # TODO: À remplacer par une vraie note
        #user_id=1, 
    )
    db.add(card)
    db.commit()
    db.refresh(card)
    return card"""

def create_card_from_note(input: CardCreateFromNote, db: Session) -> Card:
    card = Card(
        note_id=input.note_id,
        #user_id=input.user_id,
    )
    db.add(card)
    db.commit()
    db.refresh(card)
    return card

def create_card_from_content(input: CardCreateFromContent, db: Session) -> Card:
    note = Note(
        deck_id=input.deck_id, #TODO
        content=input.content.model_dump()
    )
    db.add(note)
    db.flush()

    card = Card(
        note_id=note.id
        #user_id=input.user_id,
    )
    db.add(card)
    db.commit()
    db.refresh(card)
    return card

def get_all_cards_from_deck(deck_id: str, db: Session) -> list[CardResponse]:
    stmt = (
        select(Card)
        .join(Note)
        .options(joinedload(Card.note).joinedload(Note.deck))
        .where(Note.deck_id == deck_id)
    )
    cards = db.scalars(stmt).all()

    return [CardResponse.model_validate(card) for card in cards]

def update_card(card_id: str, input: CardUpdate, db: Session) -> Card:
    card = db.get(Card, card_id)

    if not card:
        return None
    
    for key, value in input.model_dump(exclude_unset=True).items():
        setattr(card, key, value)

    db.commit()
    db.refresh(card)
    return card
    
def delete_card(card_id: str, db: Session):
    card = db.get(Card, card_id)

    if not card:
        return False
    
    db.delete(card)
    db.commit()
    return True

