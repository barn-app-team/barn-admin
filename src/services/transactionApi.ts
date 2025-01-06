import { api } from "./api";

const API_URL = "/admin/v1/transactions";

export const transactionApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getProviderTransactions: builder.query<
      any,
      {
        page?: number;
        type?: string | null;
        amount_from?: number;
        amount_to?: number;
        provider?: string | null;
      }
    >({
      query: ({ page = 1, type, amount_from, amount_to, provider }) => {
        const params = new URLSearchParams();

        params.append("page", String(page));
        if (type) params.append("type", type.toLowerCase());
        if (amount_from !== undefined)
          params.append("amount_from", String(amount_from));
        if (amount_to !== undefined)
          params.append("amount_to", String(amount_to));
        if (provider && provider !== "All") {
          params.append("provider", provider);
        }

        return {
          url: `${API_URL}?${params.toString()}`,
          method: "GET",
        };
      },
      providesTags: ["Transaction"],
    }),

    getTransactionDetails: builder.query({
      query: (id) => ({
        url: `${API_URL}/${id}`,
        method: "GET",
      }),
      providesTags: ["Transaction"],
    }),

    approvePayout: builder.mutation({
      query: (id) => ({
        url: `/admin/v1/payouts/${id}/approve`,
        method: "PATCH",
      }),
    }),

    getPayouts: builder.query<any, number | void>({
      query: (page = 1) => ({
        url: `/admin/v1/payouts?page=${page}`,
        method: "GET",
      }),
      providesTags: ["Payouts"],
    }),

    getPayout: builder.query({
      query: (id) => ({
        url: `/admin/v1/payouts/${id}`,
        method: "GET",
      }),
      providesTags: ["Payouts"],
    }),
  }),
});

export const {
  useGetProviderTransactionsQuery,
  useGetTransactionDetailsQuery,
  useApprovePayoutMutation,
  useGetPayoutQuery,
  useGetPayoutsQuery,
} = transactionApi;
