import { api } from "./api";

const API_URL = "/admin/v1/products";

export const menuApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getAllMenu: builder.query<any, { page?: number }>({
      query: ({ page = 1 }) => ({
        url: `${API_URL}?page=${page}`,
        method: "GET",
      }),
      providesTags: ["User"],
    }),
  }),
});

export const { useGetAllMenuQuery } = menuApi;
