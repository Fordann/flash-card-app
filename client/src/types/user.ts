export interface UserType {
    id: string,
    username: string,
    email: string,
    daily_goal: number,
    streak: number,
}

export interface CreateUserType {
    username: string,
    email: string,
    daily_goal?: number,
    streak?: number,
    password_hash: string,
}

export interface UpdateUserType {
    username?: string,
    email?: string,
    daily_goal?: number,
    streak?: number,
}
