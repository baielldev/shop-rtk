import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";

export const productApi = createApi({
  reducerPath: "productApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://api-crud.elcho.dev/api/v1/324af-d67d7-f25ea/rtk",
  }),
  endpoints: (build) => ({
    postProducts: build.mutation({
      query: (body) => ({
        url: "/",
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "Products", id: "LIST" }],
    }),
    getProducts: build.query({
      query: () => "/",
      providesTags: ({ data }) =>
        data
          ? [
              ...data.map(({ _id }) => ({ type: "Products", id: _id })),
              { type: "Products", id: "LIST" },
            ]
          : [{ type: "Products", id: "LIST" }],
    }),
    getOneProduct: build.query({
      query: (id) => `/${id}`,
    }),
  }),
});

export const {
  usePostProductsMutation,
  useGetProductsQuery,
  useGetOneProductQuery,
} = productApi;
