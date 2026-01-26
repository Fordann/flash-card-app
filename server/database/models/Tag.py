from __future__ import annotations

from typing import TYPE_CHECKING
from database.base import Base, TimestampMixin
from sqlalchemy.orm import Mapped, mapped_column, relationship
from database.models.CardTag import card_tag_association_table

if TYPE_CHECKING:
    from database.models import Card


class Tag(Base, TimestampMixin):
    __tablename__ = "tag"

    name: Mapped[str] = mapped_column()
    color: Mapped[str] = mapped_column()

    cards: Mapped[list[Card]] = relationship(
        secondary=card_tag_association_table, back_populates="tags")

    def __repr__(self) -> str:
        return f"{super().__repr__()}, name={self.name!r}, color={self.color!r})>"