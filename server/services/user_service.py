from sqlalchemy import select
from sqlalchemy.orm import Session
from database.models.User import User
from database.schemas.user import UserCreate, UserUpdate, UserResponse


def create_user(input: UserCreate, db: Session) -> User:
    user = User(
        username=input.username,
        email=input.email,
        password_hash=input.password_hash,
        daily_goal=input.daily_goal,
        streak=input.streak
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


def get_user_by_id(user_id: int, db: Session) -> User:
    return db.get(User, user_id)


def get_all_users(db: Session) -> list[UserResponse]:
    stmt = select(User)
    users = db.scalars(stmt).all()
    return [UserResponse.model_validate(user) for user in users]


def update_user(user_id: int, input: UserUpdate, db: Session) -> User:
    user = db.get(User, user_id)

    if not user:
        return None
    
    for key, value in input.model_dump(exclude_unset=True).items():
        setattr(user, key, value)

    db.commit()
    db.refresh(user)
    return user
    

def delete_user(user_id: int, db: Session) -> bool:
    user = db.get(User, user_id)

    if not user:
        return False
    
    db.delete(user)
    db.commit()
    return True
