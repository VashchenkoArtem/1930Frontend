import { baseApi } from "../../../shared/api/baseApi";
import type { LoginRequest, RegisterRequest, RegisterResponse } from "../model/types";


export const authApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        register: builder.mutation<RegisterResponse, RegisterRequest>({
            query: (data) => ({
                url: "/auth/register",
                method: "POST",
                body: data
            })
        }),
        login: builder.mutation<void, LoginRequest>({
            query: (data) => ({
                url: "/auth/login",
                method: "POST",
                body: data,
            }),
            invalidatesTags: ["Me"]
        }),
        logout: builder.mutation<void, void>({
            query: () => ({
                url: "/auth/logout",
                method: "POST",
            }),
            invalidatesTags: ["Me"]
        })
    })
})

export const { 
    useLoginMutation, 
    useRegisterMutation,
    useLogoutMutation
 } = authApi