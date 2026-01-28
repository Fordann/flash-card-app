from __future__ import annotations

from typing import TYPE_CHECKING
from database.base import Base, TimestampMixin
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import ForeignKey, Date, String
from datetime import date

if TYPE_CHECKING:
    from database.models import Card

class Progress(Base, TimestampMixin):
    __tablename__ = "progress"

    card_id: Mapped[str] = mapped_column(String(36), ForeignKey("card.id"), unique=True)
    easiness_factor: Mapped[float] = mapped_column(default=0)
    interval: Mapped[int] = mapped_column(default=0)
    repetitions: Mapped[int] = mapped_column(default=0)
    next_review_date: Mapped[date] = mapped_column(Date)

    card: Mapped[Card] = relationship(back_populates="progress")
    def __repr__(self) -> str:
        return f"{super().__repr__()}, easiness_factor={self.easiness_factor!r}, interval={self.interval!r}, repetitions={self.repetitions!r})>"