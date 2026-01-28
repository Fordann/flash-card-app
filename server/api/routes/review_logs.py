from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database.schemas.review_log import ReviewLogCreate, ReviewLogUpdate, ReviewLogResponse
from database import get_db
from services.review_log_service import (
    create_review_log,
    get_review_log_by_id,
    get_all_review_logs,
    get_card_review_logs,
    update_review_log,
    delete_review_log
)

router = APIRouter(prefix="/review-logs", tags=["review-logs"])

@router.post("/", response_model=ReviewLogResponse, status_code=201)
def create_review_log_route(input: ReviewLogCreate, db: Session = Depends(get_db)) -> ReviewLogResponse:
    review_log = create_review_log(input, db)
    return ReviewLogResponse.model_validate(review_log)


@router.get("/", response_model=list[ReviewLogResponse])
def list_review_logs(db: Session = Depends(get_db)) -> list[ReviewLogResponse]:
    return get_all_review_logs(db)


@router.get("/card/{card_id}", response_model=list[ReviewLogResponse])
def get_card_review_logs_route(card_id: str, db: Session = Depends(get_db)) -> list[ReviewLogResponse]:
    return get_card_review_logs(card_id, db)


@router.get("/{review_log_id}", response_model=ReviewLogResponse)
def get_review_log(review_log_id: str, db: Session = Depends(get_db)) -> ReviewLogResponse:
    review_log = get_review_log_by_id(review_log_id, db)
    if not review_log:
        raise HTTPException(status_code=404, detail="Review log not found")
    return ReviewLogResponse.model_validate(review_log)


@router.patch("/{review_log_id}", response_model=ReviewLogResponse)
def update_review_log_route(review_log_id: str, input: ReviewLogUpdate, db: Session = Depends(get_db)) -> ReviewLogResponse:
    review_log = update_review_log(review_log_id, input, db)
    if not review_log:
        raise HTTPException(status_code=404, detail="Review log not found")
    return ReviewLogResponse.model_validate(review_log)


@router.delete("/{review_log_id}", status_code=204)
def delete_review_log_route(review_log_id: str, db: Session = Depends(get_db)):
    if not delete_review_log(review_log_id, db):
        raise HTTPException(status_code=404, detail="Review log not found")
