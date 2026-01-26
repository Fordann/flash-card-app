from sqlalchemy import select
from sqlalchemy.orm import Session
from database.models.ReviewLog import ReviewLog
from database.schemas.review_log import ReviewLogCreate, ReviewLogUpdate, ReviewLogResponse


def create_review_log(input: ReviewLogCreate, db: Session) -> ReviewLog:
    review_log = ReviewLog(
        card_id=input.card_id,
        rating=input.rating,
        review_date=input.review_date,
        time_spent_ms=input.time_spent_ms
    )
    db.add(review_log)
    db.commit()
    db.refresh(review_log)
    return review_log


def get_review_log_by_id(review_log_id: int, db: Session) -> ReviewLog:
    return db.get(ReviewLog, review_log_id)


def get_all_review_logs(db: Session) -> list[ReviewLogResponse]:
    stmt = select(ReviewLog)
    logs = db.scalars(stmt).all()
    return [ReviewLogResponse.model_validate(log) for log in logs]


def get_card_review_logs(card_id: int, db: Session) -> list[ReviewLogResponse]:
    stmt = select(ReviewLog).where(ReviewLog.card_id == card_id)
    logs = db.scalars(stmt).all()
    return [ReviewLogResponse.model_validate(log) for log in logs]


def update_review_log(review_log_id: int, input: ReviewLogUpdate, db: Session) -> ReviewLog:
    review_log = db.get(ReviewLog, review_log_id)

    if not review_log:
        return None
    
    for key, value in input.model_dump(exclude_unset=True).items():
        setattr(review_log, key, value)

    db.commit()
    db.refresh(review_log)
    return review_log
    

def delete_review_log(review_log_id: int, db: Session) -> bool:
    review_log = db.get(ReviewLog, review_log_id)

    if not review_log:
        return False
    
    db.delete(review_log)
    db.commit()
    return True
