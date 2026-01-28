import uuid
from sqlalchemy import create_engine, func, String
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column
from datetime import datetime


def generate_uuid() -> str:
    return str(uuid.uuid4())


class Base(DeclarativeBase):
    """Abstract Class inherited by every table"""
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=generate_uuid)

    def __repr__(self) -> str:
        return f"<{self.__class__.__name__}(id={self.id!r}"
    
class TimestampMixin:
    """Mixin to add dates to tables"""
    
    #created_at: Mapped[datetime] = mapped_column(server_default=func.now)
    #updated_at: Mapped[datetime] = mapped_column(onupdate=func.now)

