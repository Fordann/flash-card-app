export type CardDirection = "F_TO_B" | "B_TO_F";

export type CardStatus = "NEW" | "LEARNING" | "REVIEW" | "LAPSED";

export interface CardType {
    id: string,
    note_id: string,
    user_id: string,
    direction: CardDirection,
    status: CardStatus,
}

export interface CreateCardType {
    note_id: string,
    user_id: string,
    direction: CardDirection,
    status?: CardStatus,
}

export interface UpdateCardType {
    direction?: CardDirection,
    status?: CardStatus,
}
