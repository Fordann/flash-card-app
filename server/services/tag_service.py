from sqlalchemy import select
from sqlalchemy.orm import Session
from database.models.Tag import Tag
from database.schemas.tag import TagCreate, TagUpdate, TagResponse


def create_tag(input: TagCreate, db: Session) -> Tag:
    tag = Tag(
        name=input.name,
        color=input.color
    )
    db.add(tag)
    db.commit()
    db.refresh(tag)
    return tag


def get_tag_by_id(tag_id: int, db: Session) -> Tag:
    return db.get(Tag, tag_id)


def get_all_tags(db: Session) -> list[TagResponse]:
    stmt = select(Tag)
    tags = db.scalars(stmt).all()
    return [TagResponse.model_validate(tag) for tag in tags]


def update_tag(tag_id: int, input: TagUpdate, db: Session) -> Tag:
    tag = db.get(Tag, tag_id)

    if not tag:
        return None
    
    for key, value in input.model_dump(exclude_unset=True).items():
        setattr(tag, key, value)

    db.commit()
    db.refresh(tag)
    return tag
    

def delete_tag(tag_id: int, db: Session) -> bool:
    tag = db.get(Tag, tag_id)

    if not tag:
        return False
    
    db.delete(tag)
    db.commit()
    return True
