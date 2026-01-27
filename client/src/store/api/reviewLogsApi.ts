import { apiSlice } from "./apiSlice";
import type { ReviewLogType, CreateReviewLogType, UpdateReviewLogType } from "../../types/reviewLog";

export const reviewLogsApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getReviewLogs: builder.query<ReviewLogType[], void>({
            query: () => "/review-logs",
            providesTags: ["ReviewLogs"],
        }),
        getCardReviewLogs: builder.query<ReviewLogType[], string>({
            query: (cardId) => `/review-logs/card/${cardId}`,
            providesTags: ["ReviewLogs"],
        }),
        getReviewLog: builder.query<ReviewLogType, string>({
            query: (id) => `/review-logs/${id}`,
            providesTags: (result, error, id) => [{ type: "ReviewLogs", id }],
        }),
        createReviewLog: builder.mutation<ReviewLogType, CreateReviewLogType>({
            query: (reviewLog) => ({
                url: "/review-logs",
                method: "POST",
                body: reviewLog,
            }),
            invalidatesTags: ["ReviewLogs"],
        }),
        updateReviewLog: builder.mutation<ReviewLogType, { id: string, data: UpdateReviewLogType }>({
            query: ({ id, data }) => ({
                url: `/review-logs/${id}`,
                method: "PATCH",
                body: data,
            }),
            invalidatesTags: (result, error, { id }) => [
                "ReviewLogs",
                { type: "ReviewLogs", id },
            ],
        }),
        deleteReviewLog: builder.mutation<void, string>({
            query: (id) => ({
                url: `/review-logs/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: (result, error, id) => [
                "ReviewLogs",
                { type: "ReviewLogs", id },
            ],
        }),
    }),
});

export const {
    useGetReviewLogsQuery,
    useGetCardReviewLogsQuery,
    useGetReviewLogQuery,
    useCreateReviewLogMutation,
    useUpdateReviewLogMutation,
    useDeleteReviewLogMutation,
} = reviewLogsApi;
