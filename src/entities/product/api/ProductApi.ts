import type { Product } from "../../../features/product/model/types";
import { baseApi } from "../../../shared/api/baseApi";

export const productApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getProducts: builder.query<Product[], void>({
            query: () => "/products"
        }),
    })
})
export const { useGetProductsQuery } = productApi;