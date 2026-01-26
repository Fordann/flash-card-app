from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database.schemas.tag import TagCreate, TagUpdate, TagResponse
from database import get_db
from services.tag_service import (
    create_tag,
    get_tag_by_id,
    get_all_tags,
    update_tag,
    delete_tag
)

router = APIRouter(prefix="/tags", tags=["tags"])

@router.post("/", response_model=TagResponse, status_code=201)
def create_tag_route(input: TagCreate, db: Session = Depends(get_db)) -> TagResponse:
    tag = create_tag(input, db)
    return TagResponse.model_validate(tag)


@router.get("/", response_model=list[TagResponse])
def list_tags(db: Session = Depends(get_db)) -> list[TagResponse]:
    return get_all_tags(db)


@router.get("/{tag_id}", response_model=TagResponse)
def get_tag(tag_id: int, db: Session = Depends(get_db)) -> TagResponse:
    tag = get_tag_by_id(tag_id, db)
    if not tag:
        raise HTTPException(status_code=404, detail="Tag not found")
    return TagResponse.model_validate(tag)


@router.patch("/{tag_id}", response_model=TagResponse)
def update_tag_route(tag_id: int, input: TagUpdate, db: Session = Depends(get_db)) -> TagResponse:
    tag = update_tag(tag_id, input, db)
    if not tag:
        raise HTTPException(status_code=404, detail="Tag not found")
    return TagResponse.model_validate(tag)


@router.delete("/{tag_id}", status_code=204)
def delete_tag_route(tag_id: int, db: Session = Depends(get_db)):
    if not delete_tag(tag_id, db):
        raise HTTPException(status_code=404, detail="Tag not found")
