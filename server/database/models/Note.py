from __future__ import annotations

from typing import TYPE_CHECKING
from database.base import Base, TimestampMixin
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import ForeignKey, JSON, String
from pydantic import BaseModel

if TYPE_CHECKING:
    from database.models import Card, Deck


class Note(Base, TimestampMixin):
    __tablename__ = "note"

    deck_id: Mapped[str] = mapped_column(String(36), ForeignKey("deck.id"))
    content: Mapped[dict] = mapped_column(JSON)
    hint: Mapped[str | None] = mapped_column()
    media_url_front: Mapped[str | None] = mapped_column()
    media_url_back: Mapped[str | None] = mapped_column()

    deck: Mapped[Deck] = relationship(back_populates="notes")
    cards: Mapped[list[Card]] = relationship(back_populates="note")

    def __repr__(self) -> str:
        return f"{super().__repr__()}, hint={self.hint!r}, media_url_front={self.media_url_front!r})>"
