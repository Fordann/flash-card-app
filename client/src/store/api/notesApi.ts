import { apiSlice } from "./apiSlice";
import type { NoteType, CreateNoteType, UpdateNoteType } from "../../types/note";

export const notesApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getNotes: builder.query<NoteType[], void>({
            query: () => "/notes",
            providesTags: ["Notes"],
        }),
        getDeckNotes: builder.query<NoteType[], string>({
            query: (deckId) => `/notes/deck/${deckId}`,
            providesTags: ["Notes"],
        }),
        getNote: builder.query<NoteType, string>({
            query: (id) => `/notes/${id}`,
            providesTags: (result, error, id) => [{ type: "Notes", id }],
        }),
        createNote: builder.mutation<NoteType, CreateNoteType>({
            query: (note) => ({
                url: "/notes",
                method: "POST",
                body: note,
            }),
            invalidatesTags: ["Notes"],
        }),
        updateNote: builder.mutation<NoteType, { id: string, data: UpdateNoteType }>({
            query: ({ id, data }) => ({
                url: `/notes/${id}`,
                method: "PATCH",
                body: data,
            }),
            invalidatesTags: (result, error, { id }) => [
                "Notes",
                { type: "Notes", id },
            ],
        }),
        deleteNote: builder.mutation<void, string>({
            query: (id) => ({
                url: `/notes/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: (result, error, id) => [
                "Notes",
                { type: "Notes", id },
            ],
        }),
    }),
});

export const {
    useGetNotesQuery,
    useGetDeckNotesQuery,
    useGetNoteQuery,
    useCreateNoteMutation,
    useUpdateNoteMutation,
    useDeleteNoteMutation,
} = notesApi;
