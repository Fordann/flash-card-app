from database.base import Base, TimestampMixin
from sqlalchemy.orm import Mapped, mapped_column


class Pdf(Base, TimestampMixin):
    __tablename__ = "pdf"

    title: Mapped[str] = mapped_column()
    file_key: Mapped[str] = mapped_column()
    page_count: Mapped[int | None] = mapped_column(default=None)

    def __repr__(self) -> str:
        return f"{super().__repr__()}, title={self.title!r})>"
