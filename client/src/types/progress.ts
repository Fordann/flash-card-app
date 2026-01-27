export interface ProgressType {
    id: string,
    card_id: string,
    easiness_factor: number,
    interval: number,
    repetitions: number,
    next_review_date: string,
}

export interface CreateProgressType {
    card_id: string,
    easiness_factor?: number,
    interval?: number,
    repetitions?: number,
    next_review_date: string,
}

export interface UpdateProgressType {
    easiness_factor?: number,
    interval?: number,
    repetitions?: number,
    next_review_date?: string,
}
