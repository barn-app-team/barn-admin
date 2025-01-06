import {
  fetchBaseQuery,
  createApi,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import { RootState } from "../app/store";
import { notifications } from "@mantine/notifications";

// interface ErrorData {
//   error: string;
// }

// function isErrorData(data: any): data is ErrorData {
//   return data && typeof data.error === "string";
// }

const customBaseQuery = async (args: any, api: any, extraOptions: any) => {
  const baseQuery = fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_BASE_URL,
    prepareHeaders: (headers, { getState }) => {
      headers.set("Accept", "application/json");
      const token = (getState() as RootState).auth.token;
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  });

  const result = await baseQuery(args, api, extraOptions);

  if (result.error) {
    const error = result.error as FetchBaseQueryError;

    if (error.status === 403) {
      notifications.show({
        color: "red",
        message: "Forbidden",
      });

      // setTimeout(() => {
      //   localStorage.removeItem("token");
      //   localStorage.removeItem("user");
      //   window.location.replace("/login");
      // }, 1000);
    }

    // if (isErrorData(error.data) && error.data.error === "Unauthenticated.") {
    //   localStorage.removeItem("token");
    //   localStorage.removeItem("user");
    //   window.location.replace("/login");
    // }
  }
  return result;
};

export const api = createApi({
  baseQuery: customBaseQuery,
  tagTypes: [
    "User",
    "Order",
    "ProductCategory",
    "Product",
    "Promotion",
    "Delivery",
    "Business",
    "Transaction",
    "Payouts",
  ],
  endpoints: () => ({}),
});
