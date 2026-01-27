export interface TagType {
    id: string,
    name: string,
    color: string,
}

export interface CreateTagType {
    name: string,
    color: string,
}

export interface UpdateTagType {
    name?: string,
    color?: string,
}
