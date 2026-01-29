import { apiSlice } from "./apiSlice";
import type { DeckType, CreateDeckType, CreateDeckFromPromptType, UpdateDeckType } from "../../types/deck";

export const decksApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getDecks: builder.query<DeckType[], void>({
            query: () => '/decks',
            providesTags: ['Decks'],
        }),
        getUserDecks: builder.query<DeckType[], string>({
            query: (userId) => `/decks/user/${userId}`,
            providesTags: ['Decks'],
        }),
        getDeck: builder.query<DeckType, string>({
            query: (id) => `/decks/${id}`,
            providesTags: (result, error, id) => [{ type: 'Decks', id}],
        }),
        createDeck: builder.mutation<DeckType, CreateDeckType>({
            query: (deck) => ({
                url: '/decks',
                method: 'POST',
                body: deck
            }),
            invalidatesTags: ['Decks'],
        }),
        createDeckFromPrompt: builder.mutation<DeckType, CreateDeckFromPromptType>({
            query: (content) => ({
                url: '/decks/prompt',
                method: 'POST',
                body: content
            }),
            invalidatesTags: ['Decks'],
        }),
        updateDeck: builder.mutation<DeckType, { id: string, data: UpdateDeckType}>({
            query: ( {id, data}) => ({
                url: `/decks/${id}`,
                method: 'PATCH',
                body: data,
            }),
            invalidatesTags: (result, error, {id}) => [
                'Decks',
                {type: 'Decks', id}
            ],
        }),
        deleteDeck: builder.mutation<void, string>({
            query: (id) => ({
                url: `/decks/${id}`,
                method: 'DELETE',
            }),     
            invalidatesTags: (result, error, id) => [
                'Decks',
                {type: 'Decks', id}
            ] 
        }),  
    }),
});

export const {
    useGetDecksQuery,
    useGetUserDecksQuery,
    useGetDeckQuery,
    useCreateDeckMutation,
    useCreateDeckFromPromptMutation,
    useUpdateDeckMutation,
    useDeleteDeckMutation,
} = decksApi;