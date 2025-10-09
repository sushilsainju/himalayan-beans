// apps/web/src/store/api.ts
import { Product } from "@himalayan-brew/types";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:4000", // NestJS backend URL
  }),
  endpoints: (builder) => ({
    getProducts: builder.query<any[], void>({
      query: () => "/shopify/products",
    }),
    getProductById: builder.query<any, string>({
      query: (id) => `/shopify/products/${id}`,
    }),
    createProduct: builder.mutation<any, { name: string }>({
      query: (body) => ({
        url: "/shopify/products",
        method: "POST",
        body,
      }),
    }),
    checkout: builder.mutation<{ url: string }, { cartItems: Product[] }>({
      query: ({ cartItems }) => ({
        url: "shopify/checkout",
        method: "POST",
        body: { cartItems },
      }),
    }),
  }),
});

export const {
  useGetProductByIdQuery,
  useGetProductsQuery,
  useCreateProductMutation,
  useCheckoutMutation,
} = api;
