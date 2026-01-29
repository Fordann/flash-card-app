import { type NoteType, type NoteContent } from "./note";
import { type DeckType } from "./deck";
export type CardDirection = "F_TO_B" | "B_TO_F";

export type CardStatus = "NEW" | "LEARNING" | "REVIEW" | "LAPSED";

export interface CardType {
    id: string,
    note_id: string,
    note: NoteType,
    deck_id: string,
    deck: DeckType,
    //user_id: string,
    direction: CardDirection,
    status: CardStatus,
}

export interface CreateCardFromContentType {
    //user_id: string,
    content: NoteContent,
    deck_id: string,
}

export interface CreateCardFromNoteType {
    note_id: string,
    //user_id: string,
    deck_id: string,
}

export interface UpdateCardType {
    direction?: CardDirection,
    status?: CardStatus,
}
