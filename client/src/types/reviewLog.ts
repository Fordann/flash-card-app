export interface ReviewLogType {
    id: string,
    card_id: string,
    rating: number,
    review_date: string,
    time_spent_ms: number,
}

export interface CreateReviewLogType {
    card_id: string,
    rating: number,
    review_date: string,
    time_spent_ms: number,
}

export interface UpdateReviewLogType {
    rating?: number,
    review_date?: string,
    time_spent_ms?: number,
}
