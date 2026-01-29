export interface DeckType {
    id: string,
    //user_id: string,
    name: string,
    description?: string,
    is_public: boolean,
}

export interface CreateDeckType {
    name: string,
    description: string,
}

export interface CreateDeckFromPromptType {
    prompt: string,
    currentKnowledge: string,
    objectiveLevel: string,
}

export interface UpdateDeckType {
    name?: string,
    description?: string,
    is_public?: boolean,
}