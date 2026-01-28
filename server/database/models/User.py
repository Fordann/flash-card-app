from __future__ import annotations

from typing import TYPE_CHECKING
from database.base import Base, TimestampMixin
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import String

if TYPE_CHECKING:
    from database.models import Card, Deck

class User(Base, TimestampMixin):
    __tablename__ = "user"

    username: Mapped[str] = mapped_column(String(50), unique=True)
    email: Mapped[str] = mapped_column(String(100), unique=True)
    password_hash: Mapped[str] = mapped_column(String(255))
    daily_goal: Mapped[int] = mapped_column(default=20)
    streak: Mapped[int] = mapped_column(default=0)

    #decks: Mapped[list[Deck]] = relationship(back_populates="user")
    #cards: Mapped[list[Card]] = relationship(back_populates="user")

    def __repr__(self) -> str:
        return f"{super().__repr__()}, username={self.username!r}, email={self.email!r}, streak={self.streak!r})>"