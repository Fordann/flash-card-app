import { apiSlice } from "./apiSlice";
import type { TagType, CreateTagType, UpdateTagType } from "../../types/tag";

export const tagsApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getTags: builder.query<TagType[], void>({
            query: () => "/tags",
            providesTags: ["Tags"],
        }),
        getTag: builder.query<TagType, string>({
            query: (id) => `/tags/${id}`,
            providesTags: (result, error, id) => [{ type: "Tags", id }],
        }),
        createTag: builder.mutation<TagType, CreateTagType>({
            query: (tag) => ({
                url: "/tags",
                method: "POST",
                body: tag,
            }),
            invalidatesTags: ["Tags"],
        }),
        updateTag: builder.mutation<TagType, { id: string, data: UpdateTagType }>({
            query: ({ id, data }) => ({
                url: `/tags/${id}`,
                method: "PATCH",
                body: data,
            }),
            invalidatesTags: (result, error, { id }) => [
                "Tags",
                { type: "Tags", id },
            ],
        }),
        deleteTag: builder.mutation<void, string>({
            query: (id) => ({
                url: `/tags/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: (result, error, id) => [
                "Tags",
                { type: "Tags", id },
            ],
        }),
    }),
});

export const {
    useGetTagsQuery,
    useGetTagQuery,
    useCreateTagMutation,
    useUpdateTagMutation,
    useDeleteTagMutation,
} = tagsApi;
