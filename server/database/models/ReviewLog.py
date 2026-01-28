from __future__ import annotations

from typing import TYPE_CHECKING
from datetime import datetime

from sqlalchemy import ForeignKey, CheckConstraint, String
from sqlalchemy.orm import Mapped, mapped_column, relationship
from database.base import Base, TimestampMixin

if TYPE_CHECKING:
    from database.models import Card

class ReviewLog(Base, TimestampMixin):
    __tablename__ = "review_log"
    __table_args__ = (
        CheckConstraint("rating >= 1 AND rating <= 4", name="rating_range"),
    )

    card_id: Mapped[str] = mapped_column(String(36), ForeignKey("card.id"))
    rating: Mapped[int] = mapped_column()  # 1-4
    review_date: Mapped[datetime] = mapped_column()
    time_spent_ms: Mapped[int] = mapped_column()

    card: Mapped[Card] = relationship(back_populates="review_logs")
    def __repr__(self) -> str:
        return f"{super().__repr__()}, rating={self.rating!r}, time_spent_ms={self.time_spent_ms!r})>"