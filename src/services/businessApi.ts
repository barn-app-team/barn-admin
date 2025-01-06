import { api } from "./api";

const API_URL = "/admin/v1/businesses";

export const businessApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getBusinesses: builder.query<any, number>({
      query: (page = 1) => ({
        url: `${API_URL}?page=${page}`,
        method: "GET",
      }),
      providesTags: ["Business"],
    }),

    getBusiness: builder.query({
      query: (id) => ({
        url: `${API_URL}/${id}`,
        method: "GET",
      }),
      providesTags: ["Business"],
    }),

    getTransaction: builder.query({
      query: ({ id, transaction_id }) => ({
        url: `${API_URL}/${id}/transaction/${transaction_id}`,
        method: "GET",
      }),
      providesTags: ["Business"],
    }),

    deleteBusiness: builder.mutation({
      query: (id) => ({
        url: `${API_URL}/${id}/delete`,
        method: "DELETE",
      }),
    }),

    disableBusiness: builder.mutation({
      query: (id) => ({
        url: `${API_URL}/${id}/deactivate`,
        method: "PUT",
      }),
    }),

    enableBusiness: builder.mutation({
      query: (id) => ({
        url: `${API_URL}/${id}/activate`,
        method: "PUT",
      }),
    }),
  }),
});

export const {
  useGetBusinessesQuery,
  useGetBusinessQuery,
  useGetTransactionQuery,
  useDeleteBusinessMutation,
  useDisableBusinessMutation,
  useEnableBusinessMutation,
} = businessApi;
