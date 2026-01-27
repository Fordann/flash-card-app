import { apiSlice } from "./apiSlice";
import type { ProgressType, CreateProgressType, UpdateProgressType } from "../../types/progress";

export const progressApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getProgressList: builder.query<ProgressType[], void>({
            query: () => "/progress",
            providesTags: ["Progress"],
        }),
        getProgressByCard: builder.query<ProgressType, string>({
            query: (cardId) => `/progress/card/${cardId}`,
            providesTags: (result, error, cardId) => [{ type: "Progress", id: cardId }],
        }),
        getProgress: builder.query<ProgressType, string>({
            query: (id) => `/progress/${id}`,
            providesTags: (result, error, id) => [{ type: "Progress", id }],
        }),
        createProgress: builder.mutation<ProgressType, CreateProgressType>({
            query: (progress) => ({
                url: "/progress",
                method: "POST",
                body: progress,
            }),
            invalidatesTags: ["Progress"],
        }),
        updateProgress: builder.mutation<ProgressType, { id: string, data: UpdateProgressType }>({
            query: ({ id, data }) => ({
                url: `/progress/${id}`,
                method: "PATCH",
                body: data,
            }),
            invalidatesTags: (result, error, { id }) => [
                "Progress",
                { type: "Progress", id },
            ],
        }),
        deleteProgress: builder.mutation<void, string>({
            query: (id) => ({
                url: `/progress/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: (result, error, id) => [
                "Progress",
                { type: "Progress", id },
            ],
        }),
    }),
});

export const {
    useGetProgressListQuery,
    useGetProgressByCardQuery,
    useGetProgressQuery,
    useCreateProgressMutation,
    useUpdateProgressMutation,
    useDeleteProgressMutation,
} = progressApi;
