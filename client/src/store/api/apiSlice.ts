import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({
        baseUrl: 'http://localhost:8000/api'
    }),
    tagTypes: ['Decks', 'Cards', 'Notes', 'Progress', 'ReviewLogs', 'Tags', 'Users'],
    endpoints: () => ({}),
});