import { api } from "./api";

const API_URL = "/admin/v1/orders";

export const ordersApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getAllOrders: builder.query<
      any,
      { page?: number; date?: string; status?: string; is_reoccuring?: string }
    >({
      query: ({ page = 1, date, is_reoccuring, status }) => {
        let url = `${API_URL}?page=${page}`;

        if (date) {
          url += `&date=${date}`;
        }

        if (status) {
          url += `&status=${status}`;
        }

        if (is_reoccuring) {
          url += `&is_reoccuring=${is_reoccuring}`;
        }

        return {
          url,
          method: "GET",
        };
      },
      providesTags: ["Order"],
    }),

    getOrder: builder.query({
      query: (id) => ({
        url: `${API_URL}/${id}`,
        method: "GET",
      }),
      providesTags: ["Order"],
    }),

    getReoccurringOrdersList: builder.query<any, { page?: number; id: string }>(
      {
        query: ({ page, id }) => ({
          url: `/admin/v1/orders/${id}/reoccurring?page=${page}`,
          method: "GET",
        }),
        // providesTags: ["Order"],
      }
    ),
  }),
});

export const {
  useGetOrderQuery,
  useGetAllOrdersQuery,
  useGetReoccurringOrdersListQuery,
} = ordersApi;
