from database.base import Base
from sqlalchemy import Table, Column, ForeignKey, String

card_tag_association_table = Table(
    "card_tag",
    Base.metadata,
    Column("card_id", String(36), ForeignKey("card.id"), primary_key=True),
    Column("tag_id", String(36), ForeignKey("tag.id"), primary_key=True),
)