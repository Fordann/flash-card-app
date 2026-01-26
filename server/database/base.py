
from sqlalchemy import create_engine, func
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column
from datetime import datetime



class Base(DeclarativeBase):
    """Abstract Class herited by every table"""
    id: Mapped[int] = mapped_column(primary_key=True)

    def __repr__(self) -> str:
        return f"<{self.__class__.__name__}(id={self.id!r}"
    
class TimestampMixin:
    """Mixin to add dates to tables"""
    
    #created_at: Mapped[datetime] = mapped_column(server_default=func.now)
    #updated_at: Mapped[datetime] = mapped_column(onupdate=func.now)

