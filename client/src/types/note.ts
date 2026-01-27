export interface NoteType {
    id: string,
    deck_id: string,
    content: Record<string, unknown>,
    hint?: string,
    media_url_front?: string,
    media_url_back?: string,
}

export interface CreateNoteType {
    deck_id: string,
    content: Record<string, unknown>,
    hint?: string,
    media_url_front?: string,
    media_url_back?: string,
}

export interface UpdateNoteType {
    content?: Record<string, unknown>,
    hint?: string,
    media_url_front?: string,
    media_url_back?: string,
}
