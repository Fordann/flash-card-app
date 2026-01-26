from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database.schemas.progress import ProgressCreate, ProgressUpdate, ProgressResponse
from database import get_db
from services.progress_service import (
    create_progress,
    get_progress_by_id,
    get_all_progress,
    get_progress_by_card,
    update_progress,
    delete_progress
)

router = APIRouter(prefix="/progress", tags=["progress"])

@router.post("/", response_model=ProgressResponse, status_code=201)
def create_progress_route(input: ProgressCreate, db: Session = Depends(get_db)) -> ProgressResponse:
    progress = create_progress(input, db)
    return ProgressResponse.model_validate(progress)


@router.get("/", response_model=list[ProgressResponse])
def list_progress(db: Session = Depends(get_db)) -> list[ProgressResponse]:
    return get_all_progress(db)


@router.get("/card/{card_id}", response_model=ProgressResponse)
def get_progress_by_card_route(card_id: int, db: Session = Depends(get_db)) -> ProgressResponse:
    progress = get_progress_by_card(card_id, db)
    if not progress:
        raise HTTPException(status_code=404, detail="Progress not found")
    return ProgressResponse.model_validate(progress)


@router.get("/{progress_id}", response_model=ProgressResponse)
def get_progress(progress_id: int, db: Session = Depends(get_db)) -> ProgressResponse:
    progress = get_progress_by_id(progress_id, db)
    if not progress:
        raise HTTPException(status_code=404, detail="Progress not found")
    return ProgressResponse.model_validate(progress)


@router.patch("/{progress_id}", response_model=ProgressResponse)
def update_progress_route(progress_id: int, input: ProgressUpdate, db: Session = Depends(get_db)) -> ProgressResponse:
    progress = update_progress(progress_id, input, db)
    if not progress:
        raise HTTPException(status_code=404, detail="Progress not found")
    return ProgressResponse.model_validate(progress)


@router.delete("/{progress_id}", status_code=204)
def delete_progress_route(progress_id: int, db: Session = Depends(get_db)):
    if not delete_progress(progress_id, db):
        raise HTTPException(status_code=404, detail="Progress not found")
