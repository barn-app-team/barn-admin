import { api } from "./api";
import {
  MANAGEMENT_API_PATH,
  PLATFORM_API_PATH,
  managementListQuery,
} from "./platformRoutes";
import type {
  ApiResponse,
  Barn,
  BarnDetails,
  DashboardData,
  ListFilters,
  PageData,
  Payout,
  PlatformTransaction,
  PlatformUser,
  PlatformUserDetails,
  SystemConfig,
} from "./platformTypes";

const managementApi = api.injectEndpoints({
  endpoints: (builder) => ({
    dashboard: builder.query<ApiResponse<DashboardData>, void>({
      query: () => `${PLATFORM_API_PATH}/dashboard`,
      providesTags: ["Dashboard"],
    }),
    platformUsers: builder.query<
      ApiResponse<PageData<PlatformUser>>,
      ListFilters
    >({
      query: (filters) => managementListQuery("users", filters),
      providesTags: (result) => [
        ...(result?.data.items.map(({ id }) => ({
          type: "User" as const,
          id,
        })) ?? []),
        { type: "User", id: "LIST" },
      ],
    }),
    platformUser: builder.query<ApiResponse<PlatformUserDetails>, string>({
      query: (id) => `${MANAGEMENT_API_PATH}/users/${id}`,
      providesTags: (_result, _error, id) => [{ type: "User", id }],
    }),
    updatePlatformUser: builder.mutation<
      ApiResponse<PlatformUser>,
      {
        id: string;
        data: Pick<PlatformUser, "first_name" | "last_name" | "email"> & {
          phone?: string;
        };
      }
    >({
      query: ({ id, data }) => ({
        url: `${MANAGEMENT_API_PATH}/users/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "User", id },
        { type: "User", id: "LIST" },
        "Dashboard",
      ],
    }),
    deactivatePlatformUser: builder.mutation<ApiResponse<null>, string>({
      query: (id) => ({
        url: `${MANAGEMENT_API_PATH}/users/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "User", id },
        { type: "User", id: "LIST" },
        "Dashboard",
      ],
    }),
    restorePlatformUser: builder.mutation<ApiResponse<PlatformUser>, string>({
      query: (id) => ({
        url: `${MANAGEMENT_API_PATH}/users/${id}/restore`,
        method: "POST",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "User", id },
        { type: "User", id: "LIST" },
        "Dashboard",
      ],
    }),
    barns: builder.query<ApiResponse<PageData<Barn>>, ListFilters>({
      query: (filters) => managementListQuery("barns", filters),
      providesTags: (result) => [
        ...(result?.data.items.map(({ id }) => ({
          type: "Barn" as const,
          id,
        })) ?? []),
        { type: "Barn", id: "LIST" },
      ],
    }),
    barn: builder.query<ApiResponse<BarnDetails>, string>({
      query: (id) => `${MANAGEMENT_API_PATH}/barns/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Barn", id }],
    }),
    toggleBarnStatus: builder.mutation<ApiResponse<Barn>, string>({
      query: (id) => ({
        url: `${MANAGEMENT_API_PATH}/barns/${id}/toggle-status`,
        method: "POST",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "Barn", id },
        { type: "Barn", id: "LIST" },
        "Dashboard",
      ],
    }),
    transactions: builder.query<
      ApiResponse<PageData<PlatformTransaction>>,
      ListFilters
    >({
      query: (filters) => managementListQuery("transactions", filters),
      providesTags: (result) => [
        ...(result?.data.items.map(({ id }) => ({
          type: "Transaction" as const,
          id,
        })) ?? []),
        { type: "Transaction", id: "LIST" },
      ],
    }),
    platformTransaction: builder.query<
      ApiResponse<PlatformTransaction>,
      string
    >({
      query: (id) => `${MANAGEMENT_API_PATH}/transactions/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Transaction", id }],
    }),
    platformPayouts: builder.query<ApiResponse<PageData<Payout>>, ListFilters>({
      query: (filters) => managementListQuery("payouts", filters),
      providesTags: (result) => [
        ...(result?.data.items.map(({ id }) => ({
          type: "Payout" as const,
          id,
        })) ?? []),
        { type: "Payout", id: "LIST" },
      ],
    }),
    platformPayout: builder.query<ApiResponse<Payout>, string>({
      query: (id) => `${MANAGEMENT_API_PATH}/payouts/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Payout", id }],
    }),
    approvePlatformPayout: builder.mutation<ApiResponse<Payout>, string>({
      query: (id) => ({
        url: `${MANAGEMENT_API_PATH}/payouts/${id}/approve`,
        method: "POST",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "Payout", id },
        { type: "Payout", id: "LIST" },
        { type: "Transaction", id: "LIST" },
        "Dashboard",
      ],
    }),
    rejectPlatformPayout: builder.mutation<
      ApiResponse<Payout>,
      { id: string; reason: string }
    >({
      query: ({ id, reason }) => ({
        url: `${MANAGEMENT_API_PATH}/payouts/${id}/reject`,
        method: "POST",
        body: { reason },
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "Payout", id },
        { type: "Payout", id: "LIST" },
        { type: "Transaction", id: "LIST" },
        "Dashboard",
      ],
    }),
    systemConfigs: builder.query<ApiResponse<SystemConfig[]>, void>({
      query: () => `${MANAGEMENT_API_PATH}/configs`,
      providesTags: [{ type: "Config", id: "LIST" }],
    }),
    createSystemConfig: builder.mutation<
      ApiResponse<SystemConfig>,
      Pick<SystemConfig, "key" | "value">
    >({
      query: (body) => ({
        url: `${MANAGEMENT_API_PATH}/configs`,
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "Config", id: "LIST" }],
    }),
    updateSystemConfig: builder.mutation<
      ApiResponse<SystemConfig>,
      Pick<SystemConfig, "id" | "value">
    >({
      query: ({ id, value }) => ({
        url: `${MANAGEMENT_API_PATH}/configs/${id}`,
        method: "PUT",
        body: { value },
      }),
      invalidatesTags: [{ type: "Config", id: "LIST" }],
    }),
    deleteSystemConfig: builder.mutation<ApiResponse<null>, number>({
      query: (id) => ({
        url: `${MANAGEMENT_API_PATH}/configs/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "Config", id: "LIST" }],
    }),
  }),
});

export const {
  useDashboardQuery,
  usePlatformUsersQuery,
  usePlatformUserQuery,
  useUpdatePlatformUserMutation,
  useDeactivatePlatformUserMutation,
  useRestorePlatformUserMutation,
  useBarnsQuery,
  useBarnQuery,
  useToggleBarnStatusMutation,
  useTransactionsQuery,
  usePlatformTransactionQuery,
  usePlatformPayoutsQuery,
  usePlatformPayoutQuery,
  useApprovePlatformPayoutMutation,
  useRejectPlatformPayoutMutation,
  useSystemConfigsQuery,
  useCreateSystemConfigMutation,
  useUpdateSystemConfigMutation,
  useDeleteSystemConfigMutation,
} = managementApi;
