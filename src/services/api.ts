import { fetchBaseQuery, createApi } from "@reduxjs/toolkit/query/react";
import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import type { RootState } from "../app/store";
import { clearSession } from "../features/authSlice";
import { clearStoredSession } from "./sessionStorage";

// Configure the server origin; endpoint paths include /api/v1/platform.
const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_BASE_URL || "/",
  prepareHeaders: (headers, { getState }) => {
    headers.set("Accept", "application/json");
    const token = (getState() as RootState).auth.token;
    if (token) headers.set("Authorization", `Bearer ${token}`);
    return headers;
  },
});

const customBaseQuery: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, queryApi, extraOptions) => {
  const token = (queryApi.getState() as RootState).auth.token;
  const result = await baseQuery(args, queryApi, extraOptions);
  const url = typeof args === "string" ? args : args.url;
  // Invalid login credentials must leave the sign-in form available.
  if (
    result.error?.status === 401 &&
    !url.endsWith("/login") &&
    token === (queryApi.getState() as RootState).auth.token
  ) {
    clearStoredSession();
    queryApi.dispatch(clearSession());
    queryApi.dispatch(api.util.resetApiState());
  }
  return result;
};

export const api = createApi({
  baseQuery: customBaseQuery,
  refetchOnFocus: true,
  refetchOnReconnect: true,
  tagTypes: [
    "User",
    "Transaction",
    "Payout",
    "Barn",
    "Dashboard",
    "Profile",
    "Role",
    "Team",
  ],
  endpoints: () => ({}),
});
