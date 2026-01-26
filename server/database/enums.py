from enum import Enum

class DirectionEnum(str, Enum):
    F_TO_B = "F_TO_B"  # front to back
    B_TO_F = "B_TO_F"  # back to front

class StatusEnum(str, Enum):
    NEW = "NEW"
    LEARNING = "LEARNING"
    REVIEW = "REVIEW"
    LAPSED = "LAPSED"