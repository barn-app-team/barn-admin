import { api } from "./api";
import { PLATFORM_API_PATH } from "./platformRoutes";
import type { Admin, ApiResponse, PlatformRole } from "./platformTypes";

type CreateAdminInput = {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  roles: string[];
};

const accessApi = api.injectEndpoints({
  endpoints: (builder) => ({
    platformRoles: builder.query<ApiResponse<PlatformRole[]>, void>({
      query: () => `${PLATFORM_API_PATH}/roles`,
      providesTags: (result) => [
        ...(result?.data.map(({ id }) => ({
          type: "Role" as const,
          id: String(id),
        })) ?? []),
        { type: "Role", id: "LIST" },
      ],
    }),
    platformRole: builder.query<ApiResponse<PlatformRole>, string>({
      query: (id) => `${PLATFORM_API_PATH}/roles/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Role", id }],
    }),
    platformPermissions: builder.query<
      ApiResponse<Record<string, string[]>>,
      void
    >({
      query: () => `${PLATFORM_API_PATH}/permissions`,
      providesTags: ["Role"],
    }),
    createPlatformRole: builder.mutation<
      ApiResponse<PlatformRole>,
      { name: string; permissions: string[] }
    >({
      query: (body) => ({
        url: `${PLATFORM_API_PATH}/roles`,
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "Role", id: "LIST" }],
    }),
    renamePlatformRole: builder.mutation<
      ApiResponse<PlatformRole>,
      { id: string; name: string }
    >({
      query: ({ id, name }) => ({
        url: `${PLATFORM_API_PATH}/roles/${id}`,
        method: "PUT",
        body: { name },
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "Role", id },
        { type: "Role", id: "LIST" },
        "Team",
        "Profile",
      ],
    }),
    assignRolePermissions: builder.mutation<
      ApiResponse<Pick<PlatformRole, "id" | "name" | "permissions">>,
      { id: string; permissions: string[] }
    >({
      query: ({ id, permissions }) => ({
        url: `${PLATFORM_API_PATH}/roles/${id}/permissions`,
        method: "POST",
        body: { permissions },
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "Role", id },
        "Team",
        "Profile",
      ],
    }),
    admins: builder.query<ApiResponse<Admin[]>, void>({
      query: () => `${PLATFORM_API_PATH}/admins`,
      providesTags: (result) => [
        ...(result?.data.map(({ id }) => ({
          type: "Team" as const,
          id: String(id),
        })) ?? []),
        { type: "Team", id: "LIST" },
      ],
    }),
    admin: builder.query<ApiResponse<Admin>, string>({
      query: (id) => `${PLATFORM_API_PATH}/admins/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Team", id }],
    }),
    createAdmin: builder.mutation<
      ApiResponse<Omit<Admin, "permissions">>,
      CreateAdminInput
    >({
      query: (body) => ({
        url: `${PLATFORM_API_PATH}/admins`,
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "Team", id: "LIST" }],
    }),
    assignAdminRoles: builder.mutation<
      ApiResponse<Pick<Admin, "id" | "name" | "roles" | "permissions">>,
      { id: string; roles: string[] }
    >({
      query: ({ id, roles }) => ({
        url: `${PLATFORM_API_PATH}/admins/${id}/roles`,
        method: "POST",
        body: { roles },
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "Team", id },
        { type: "Team", id: "LIST" },
        "Profile",
      ],
    }),
  }),
});

export const {
  usePlatformRolesQuery,
  usePlatformRoleQuery,
  usePlatformPermissionsQuery,
  useCreatePlatformRoleMutation,
  useRenamePlatformRoleMutation,
  useAssignRolePermissionsMutation,
  useAdminsQuery,
  useAdminQuery,
  useCreateAdminMutation,
  useAssignAdminRolesMutation,
} = accessApi;
