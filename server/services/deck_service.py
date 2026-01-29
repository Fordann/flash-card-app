from sqlalchemy import select
from sqlalchemy.orm import Session
from database.models.Deck import Deck
from database.models.Note import Note
from database.models.Card import Card
from database.schemas.deck import DeckCreate, DeckCreateFromPrompt, DeckUpdate, DeckResponse
from ai.claude import generate_deck_from_prompt

def create_empty_deck(input: DeckCreate, db: Session) -> Deck:
    deck = Deck(
        #user_id=input.user_id,
        name=input.name,
        description=input.description,
        is_public=input.is_public
    )
    db.add(deck)
    db.commit()
    db.refresh(deck)
    return deck


def create_deck_from_prompt(input: DeckCreateFromPrompt, db: Session) -> Deck:
    prompt_data = {
        "context": f"{input.prompt}\n\nCurrent knowledge: {input.currentKnowledge}",
        "objective": input.objectiveLevel,
        "count": 10
    }
    result = generate_deck_from_prompt(prompt_data)

    deck = Deck(
        #user_id=input.user_id,
        name=result.meta.name,
        description=result.meta.description,
    )
    db.add(deck)
    db.flush()  

    notes = [
        Note(
            deck_id=deck.id,
            content={"front": card_data.question, "back": card_data.answer}
        )
        for card_data in result.deck
    ]
    db.add_all(notes)
    db.flush() 

    cards = [Card(note_id=note.id) for note in notes]
    db.add_all(cards)

    db.commit()
    db.refresh(deck)
    return deck


def get_deck_by_id(deck_id: str, db: Session) -> Deck:
    return db.get(Deck, deck_id)


def get_all_decks(db: Session) -> list[DeckResponse]:
    stmt = select(Deck)
    decks = db.scalars(stmt).all()
    return [DeckResponse.model_validate(deck) for deck in decks]


#def get_user_decks(user_id: int, db: Session) -> list[DeckResponse]:
#    stmt = select(Deck).where(Deck.user_id == user_id)
#    decks = db.scalars(stmt).all()
#    return [DeckResponse.model_validate(deck) for deck in decks]


def update_deck(deck_id: str, input: DeckUpdate, db: Session) -> Deck:
    deck = db.get(Deck, deck_id)

    if not deck:
        return None
    
    for key, value in input.model_dump(exclude_unset=True).items():
        setattr(deck, key, value)

    db.commit()
    db.refresh(deck)
    return deck
    

def delete_deck(deck_id: str, db: Session) -> bool:
    deck = db.get(Deck, deck_id)

    if not deck:
        return False
    
    db.delete(deck)
    db.commit()
    return True
