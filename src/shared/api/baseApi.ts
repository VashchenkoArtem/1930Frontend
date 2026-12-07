import { createApi, fetchBaseQuery, type BaseQueryFn, type FetchArgs, type FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import { Mutex } from "async-mutex";

const mutex = new Mutex()

const baseQuery = fetchBaseQuery({
    baseUrl: "http://localhost:3000",
    credentials: "include"
})

const baseQueryWithReauth: BaseQueryFn<
    string | FetchArgs,
    unknown,
    FetchBaseQueryError
> = async (args, api, extraOptions) => {
    await mutex.waitForUnlock()
    let result = await baseQuery(args, api, extraOptions)

    if(result.error && result.error.status === 401){
        if(!mutex.isLocked()){
            const realese = await mutex.acquire()
            try {
                const refreshResult = await baseQuery(
                    {
                        url: "/auth/refresh", 
                        method: "POST"
                    },
                    api,
                    extraOptions
                )
                if(refreshResult.data){
                    result = await baseQuery(args, api, extraOptions)
                }
            } catch(error){
                console.log(error)
            } finally {
                realese()
            }
        }
    } else {
        await mutex.waitForUnlock()
        result = await baseQuery(args, api, extraOptions)
    }
    return result
}

export const baseApi = createApi({
    reducerPath: "api",
    tagTypes: ["Me"],
    baseQuery: baseQueryWithReauth,
    endpoints: () => ({})
})