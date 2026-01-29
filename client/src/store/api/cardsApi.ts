import { apiSlice } from "./apiSlice";
import type { CardType, CreateCardFromContentType, CreateCardFromNoteType, UpdateCardType } from "../../types/card";

export const cardsApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getCardsFromDeck: builder.query<CardType[], string>({
            query: (deck_id) => `/cards/deck/${deck_id}`,
            providesTags: ["Cards"],
        }),
        createCardFromSingleWord: builder.mutation<CardType, string>({
            query: (input) => ({
                url: "/cards/single_word",
                method: "POST",
                body: input,
            }),
            invalidatesTags: ["Cards"],
        }),
        createCardFromContent: builder.mutation<CardType, CreateCardFromContentType>({
            query: (card) => ({
                url: "/cards/all_content",
                method: "POST",
                body: card,
            }),
            invalidatesTags: ["Cards"],
        }),
        updateCard: builder.mutation<CardType, { id: string, data: UpdateCardType }>({
            query: ({ id, data }) => ({
                url: `/cards/${id}`,
                method: "PATCH",
                body: data,
            }),
            invalidatesTags: (result, error, { id }) => [
                "Cards",
                { type: "Cards", id },
            ],
        }),
        deleteCard: builder.mutation<void, string>({
            query: (id) => ({
                url: `/cards/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: (result, error, id) => [
                "Cards",
                { type: "Cards", id },
            ],
        }),
    }),
});

export const {
    useGetCardsFromDeckQuery,
    useCreateCardFromSingleWordMutation,
    useCreateCardFromContentMutation,
    useUpdateCardMutation,
    useDeleteCardMutation,
} = cardsApi;
