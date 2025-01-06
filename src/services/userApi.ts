import { api } from "./api";

const API_URL = "/admin/v1/users";

export const userApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getUsers: builder.query<any, { page?: number; type?: string }>({
      query: ({ page = 1, type = "recipient" }) => ({
        url: `${API_URL}?type=${type}&page=${page}`,
        method: "GET",
      }),
      providesTags: ["User"],
    }),

    getUser: builder.query({
      query: (id) => ({
        url: `${API_URL}/${id}`,
        method: "GET",
      }),
      providesTags: ["User"],
    }),

    getUserOrders: builder.query<any, { id: string; page: number }>({
      query: ({ id, page = 1 }) => ({
        url: `${API_URL}/${id}/orders?page=${page}`,
        method: "GET",
      }),
      providesTags: ["User"],
    }),

    getKyc: builder.query<any, number>({
      query: (page = 1) => ({
        url: `/admin/v1/kyc?page=${page}`,
        method: "GET",
      }),
      // providesTags: ["User"],
    }),

    getUserProducts: builder.query<any, { id: string; page: number }>({
      query: ({ id, page = 1 }) => ({
        url: `${API_URL}/${id}/products?page=${page}`,
        method: "GET",
      }),
      providesTags: ["User"],
    }),

    getUserDonations: builder.query<any, { id: string; page: number }>({
      query: ({ id, page = 1 }) => ({
        url: `${API_URL}/${id}/donations?page=${page}`,
        method: "GET",
      }),
      providesTags: ["User"],
    }),

    verifyKyc: builder.mutation({
      query: (data) => ({
        url: "/admin/v1/kyc/verify-cac",
        method: "POST",
        body: data,
      }),
    }),

    deleteUser: builder.mutation({
      query: (id) => ({
        url: `${API_URL}/${id}/delete`,
        method: "DELETE",
      }),
    }),

    disableUser: builder.mutation({
      query: (id) => ({
        url: `${API_URL}/${id}/disable`,
        method: "PATCH",
      }),
    }),

    enableUser: builder.mutation({
      query: (id) => ({
        url: `${API_URL}/${id}/enable`,
        method: "PATCH",
      }),
    }),

    editUser: builder.mutation({
      query: ({ data, id }) => ({
        url: `${API_URL}/${id}`,
        method: "PUT",
        body: data,
      }),
    }),
  }),
});

export const {
  useGetUsersQuery,
  useGetUserQuery,
  useGetUserDonationsQuery,
  useGetUserOrdersQuery,
  useGetUserProductsQuery,
  useVerifyKycMutation,
  useGetKycQuery,
  useDeleteUserMutation,
  useDisableUserMutation,
  useEnableUserMutation,
  useEditUserMutation,
} = userApi;
