from __future__ import annotations

from typing import TYPE_CHECKING
from database.base import Base, TimestampMixin
from sqlalchemy import ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

if TYPE_CHECKING:
    from database.models import User, Note

class Deck(Base, TimestampMixin):
    __tablename__ = "deck"

    #user_id: Mapped[int] = mapped_column(ForeignKey("user.id"))
    name: Mapped[str] = mapped_column()
    description: Mapped[str | None] = mapped_column()
    is_public: Mapped[bool] = mapped_column(default=False)
    
    #user: Mapped[User] = relationship(back_populates="decks")
    notes: Mapped[list[Note]] = relationship(back_populates="deck")

    def __repr__(self) -> str:
        return f"{super().__repr__()}, name={self.name!r}, is_public={self.is_public!r})>"
