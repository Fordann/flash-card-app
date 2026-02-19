from database.base import Base, TimestampMixin
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import JSON, Text
from typing import Any


class Schedule(Base, TimestampMixin):
    __tablename__ = "schedule"

    url: Mapped[str] = mapped_column(Text)
    events: Mapped[Any] = mapped_column(JSON)

    def __repr__(self) -> str:
        return f"{super().__repr__()}, url={self.url!r})>"
