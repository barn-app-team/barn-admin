import { api } from "./api";

export const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    acceptInvite: builder.mutation({
      query: ({ data, token }) => ({
        url: `api/team-members/invite/${token}/accept`,
        method: "POST",
        body: data,
      }),
    }),
    login: builder.mutation({
      query: (data) => ({
        url: "admin/v1/auth/login",
        method: "POST",
        body: data,
      }),
    }),

    logout: builder.mutation<any, void>({
      query: () => ({
        url: "auth/logout",
        method: "POST",
      }),
    }),

    enableMaintenance: builder.mutation<any, void>({
      query: () => ({
        url: "admin/v1/enable-maintenance",
        method: "POST",
      }),
    }),

    disableMaintenance: builder.mutation<any, void>({
      query: () => ({
        url: "admin/v1/disable-maintenance",
        method: "POST",
      }),
    }),

    getMaintenanceStatus: builder.query<any, void>({
      query: () => ({
        url: "admin/v1/maintenance-status",
        method: "GET",
      }),
    }),
  }),
});

export const {
  useLogoutMutation,
  useLoginMutation,
  useEnableMaintenanceMutation,
  useDisableMaintenanceMutation,
  useGetMaintenanceStatusQuery,
  useAcceptInviteMutation,
} = authApi;
