from database.base import Base
from sqlalchemy import Table, Column, ForeignKey

card_tag_association_table = Table(
    "card_tag",
    Base.metadata,
    Column("card_id", ForeignKey("card.id"), primary_key=True),
    Column("tag_id", ForeignKey("tag.id"), primary_key=True),
)