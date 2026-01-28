from __future__ import annotations

from typing import TYPE_CHECKING
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import Enum as SQLEnum, ForeignKey, String
from database.base import Base, TimestampMixin
from database.enums import DirectionEnum, StatusEnum
from database.models.CardTag import card_tag_association_table

if TYPE_CHECKING:
    from database.models import Note, User, Progress, ReviewLog, Tag

class Card(Base, TimestampMixin):
    __tablename__ = "card"

    note_id: Mapped[str] = mapped_column(String(36), ForeignKey("note.id"))
    #user_id: Mapped[int] = mapped_column(ForeignKey("user.id"))

    direction: Mapped[DirectionEnum] = mapped_column(SQLEnum(DirectionEnum), default=DirectionEnum.F_TO_B)
    status: Mapped[StatusEnum] = mapped_column(SQLEnum(StatusEnum), default=StatusEnum.NEW)

    note: Mapped[Note] = relationship(back_populates="cards")
    #user: Mapped[User] = relationship(back_populates="cards")
    progress: Mapped[Progress] = relationship(back_populates="card", uselist=False)
    review_logs: Mapped[list[ReviewLog]] = relationship(back_populates="card")
    tags: Mapped[list[Tag]] = relationship(secondary=card_tag_association_table, back_populates="cards")

    def __repr__(self) -> str:
        return f"{super().__repr__()}, direction={self.direction!r}, status={self.status!r})>"
