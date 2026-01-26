from pydantic import BaseModel, ConfigDict, EmailStr


class UserBase(BaseModel):
    username: str
    email: EmailStr
    daily_goal: int = 20
    streak: int = 0


class UserCreate(UserBase):
    password_hash: str


class UserUpdate(BaseModel):
    username: str | None = None
    email: EmailStr | None = None
    daily_goal: int | None = None
    streak: int | None = None


class UserResponse(UserBase):
    id: int
    
    model_config = ConfigDict(from_attributes=True)
