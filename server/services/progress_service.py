from sqlalchemy import select
from sqlalchemy.orm import Session
from database.models.Progress import Progress
from database.schemas.progress import ProgressCreate, ProgressUpdate, ProgressResponse


def create_progress(input: ProgressCreate, db: Session) -> Progress:
    progress = Progress(
        card_id=input.card_id,
        easiness_factor=input.easiness_factor,
        interval=input.interval,
        repetitions=input.repetitions,
        next_review_date=input.next_review_date
    )
    db.add(progress)
    db.commit()
    db.refresh(progress)
    return progress


def get_progress_by_id(progress_id: str, db: Session) -> Progress:
    return db.get(Progress, progress_id)


def get_all_progress(db: Session) -> list[ProgressResponse]:
    stmt = select(Progress)
    progress_list = db.scalars(stmt).all()
    return [ProgressResponse.model_validate(p) for p in progress_list]


def get_progress_by_card(card_id: str, db: Session) -> Progress:
    stmt = select(Progress).where(Progress.card_id == card_id)
    return db.scalars(stmt).first()


def update_progress(progress_id: str, input: ProgressUpdate, db: Session) -> Progress:
    progress = db.get(Progress, progress_id)

    if not progress:
        return None
    
    for key, value in input.model_dump(exclude_unset=True).items():
        setattr(progress, key, value)

    db.commit()
    db.refresh(progress)
    return progress
    

def delete_progress(progress_id: str, db: Session) -> bool:
    progress = db.get(Progress, progress_id)

    if not progress:
        return False
    
    db.delete(progress)
    db.commit()
    return True
