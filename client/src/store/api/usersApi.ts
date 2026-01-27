import { apiSlice } from "./apiSlice";
import type { UserType, CreateUserType, UpdateUserType } from "../../types/user";

export const usersApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getUsers: builder.query<UserType[], void>({
            query: () => "/users",
            providesTags: ["Users"],
        }),
        getUser: builder.query<UserType, string>({
            query: (id) => `/users/${id}`,
            providesTags: (result, error, id) => [{ type: "Users", id }],
        }),
        createUser: builder.mutation<UserType, CreateUserType>({
            query: (user) => ({
                url: "/users",
                method: "POST",
                body: user,
            }),
            invalidatesTags: ["Users"],
        }),
        updateUser: builder.mutation<UserType, { id: string, data: UpdateUserType }>({
            query: ({ id, data }) => ({
                url: `/users/${id}`,
                method: "PATCH",
                body: data,
            }),
            invalidatesTags: (result, error, { id }) => [
                "Users",
                { type: "Users", id },
            ],
        }),
        deleteUser: builder.mutation<void, string>({
            query: (id) => ({
                url: `/users/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: (result, error, id) => [
                "Users",
                { type: "Users", id },
            ],
        }),
    }),
});

export const {
    useGetUsersQuery,
    useGetUserQuery,
    useCreateUserMutation,
    useUpdateUserMutation,
    useDeleteUserMutation,
} = usersApi;
