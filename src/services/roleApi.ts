import { api } from "./api";

export const roleApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getRoles: builder.query<any, { page?: number; params?: string }>({
      query: ({ page = 1, params }) => ({
        url: `/admin/v1/roles?page=${page}${
          params !== undefined ? "&" + params : ""
        }`,
        method: "GET",
      }),
    }),

    createRole: builder.mutation<any, any>({
      query: (data) => ({
        url: "/admin/v1/roles",
        method: "POST",
        body: data,
      }),
    }),

    getPermissions: builder.query<any, void>({
      query: () => ({
        url: "/admin/v1/permissions",
        method: "GET",
      }),
    }),

    getRole: builder.query<any, any>({
      query: (id) => ({
        url: `/admin/v1/roles/${id}`,
        method: "GET",
      }),
    }),

    updateRole: builder.mutation({
      query: ({ id, data }) => ({
        url: `/admin/v1/roles/${id}`,
        method: "PUT",
        body: data,
      }),
    }),

    updateRoleStatus: builder.mutation({
      query: ({ id, data }) => ({
        url: `/admin/v1/roles/${id}/update-status`,
        method: "PATCH",
        body: data,
      }),
    }),
  }),
});

export const {
  useGetRolesQuery,
  useGetPermissionsQuery,
  useCreateRoleMutation,
  useGetRoleQuery,
  useUpdateRoleMutation,
  useUpdateRoleStatusMutation,
} = roleApi;
