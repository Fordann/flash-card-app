import type { DeckType } from "./deck";

export interface NoteType {
    id: string,
    deck_id: string,
    deck: DeckType,
    content: NoteContent,
    hint?: string,
    media_url_front?: string,
    media_url_back?: string,
}

export interface NoteContent {
    front: string;
    back: string;
}

export interface CreateNoteType {
    deck_id: string,
    content: NoteContent,
    hint?: string,
    media_url_front?: string,
    media_url_back?: string,
}

export interface UpdateNoteType {
    content?: NoteContent,
    hint?: string,
    media_url_front?: string,
    media_url_back?: string,
}
