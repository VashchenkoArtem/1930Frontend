import { baseApi } from "../../../shared/api/baseApi";
import type { GetProductsParams, ProductsPageResponse } from "../model/types";

export const productApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getProducts: builder.query<ProductsPageResponse, GetProductsParams>({
            query: ({page, take, categoryId}) => ({
                url: '/products',
                params: {
                    page, 
                    take, 
                    ...(categoryId !== undefined ? {categoryId} : {})
                }
            })
        }),
    })
})

export const { useGetProductsQuery } = productApi;