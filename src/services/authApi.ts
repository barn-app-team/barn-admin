import { api } from "./api";
import { PLATFORM_API_PATH } from "./platformRoutes";
import type { Admin, ApiResponse } from "./platformTypes";

type LoginCredentials = { email: string; password: string };

type ProfileUpdate = {
  name?: string;
  email?: string;
  password?: string;
  password_confirmation?: string;
};

const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    platformLogin: builder.mutation<
      ApiResponse<{ token: string; admin: Admin }>,
      LoginCredentials
    >({
      query: (body) => ({
        url: `${PLATFORM_API_PATH}/login`,
        method: "POST",
        body,
      }),
    }),
    platformLogout: builder.mutation<ApiResponse<null>, void>({
      query: () => ({ url: `${PLATFORM_API_PATH}/logout`, method: "POST" }),
    }),
    profile: builder.query<ApiResponse<Admin>, void>({
      query: () => `${PLATFORM_API_PATH}/profile`,
      providesTags: ["Profile"],
    }),
    updateProfile: builder.mutation<ApiResponse<Admin>, ProfileUpdate>({
      query: (body) => ({
        url: `${PLATFORM_API_PATH}/profile`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Profile"],
    }),
  }),
});

export const {
  usePlatformLoginMutation,
  usePlatformLogoutMutation,
  useProfileQuery,
  useUpdateProfileMutation,
} = authApi;
