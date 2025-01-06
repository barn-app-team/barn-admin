import { api } from "./api";

export const settingApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getSettings: builder.query<any, void>({
      query: () => ({
        url: "admin/v1/app-settings",
        method: "GET",
      }),
    }),

    updateSettings: builder.mutation({
      query: (data) => ({
        url: "admin/v1/app-settings",
        method: "PUT",
        body: data,
      }),
    }),

    changePassword: builder.mutation({
      query: (data) => ({
        url: "admin/v1/app-settings/password",
        method: "PUT",
        body: data,
      }),
    }),
  }),
});

export const {
  useGetSettingsQuery,
  useUpdateSettingsMutation,
  useChangePasswordMutation,
} = settingApi;
