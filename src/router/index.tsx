import { createBrowserRouter, Navigate } from "react-router-dom";
import type { ComponentType } from "react";
import Protected from "../components/Auth/Protected";
import Login from "../pages/login";
import Root from "../pages/root";
import ErrorPage from "../pages/error-page";

const lazyPage =
  (load: () => Promise<{ default: ComponentType }>) => async () => ({
    Component: (await load()).default,
  });

const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <ErrorPage />,
    element: (
      <Protected>
        <Root />
      </Protected>
    ),
    children: [
      { index: true, lazy: lazyPage(() => import("../pages/dashboard")) },
      { path: "users", lazy: lazyPage(() => import("../pages/users")) },
      {
        path: "users/:id",
        lazy: lazyPage(() => import("../pages/user-details")),
      },
      { path: "barns", lazy: lazyPage(() => import("../pages/barns")) },
      {
        path: "barns/:id",
        lazy: lazyPage(() => import("../pages/barn-details")),
      },
      {
        path: "transactions",
        lazy: lazyPage(() => import("../pages/transactions")),
      },
      {
        path: "transactions/:id",
        lazy: lazyPage(() => import("../pages/admin-transaction-details")),
      },
      { path: "payouts", lazy: lazyPage(() => import("../pages/payouts")) },
      {
        path: "payouts/:id",
        lazy: lazyPage(() => import("../pages/payout-details")),
      },
      { path: "roles", lazy: lazyPage(() => import("../pages/roles")) },
      { path: "roles/new", lazy: lazyPage(() => import("../pages/new-role")) },
      {
        path: "roles/:id",
        lazy: lazyPage(() => import("../pages/update-role")),
      },
      { path: "teams", lazy: lazyPage(() => import("../pages/team")) },
      {
        path: "teams/new",
        lazy: lazyPage(() => import("../pages/invite-team-member")),
      },
      { path: "teams/invite", element: <Navigate to="/teams/new" replace /> },
      {
        path: "teams/:id",
        lazy: lazyPage(() => import("../pages/team-member-details")),
      },
      {
        path: "settings",
        lazy: lazyPage(() => import("../pages/settings")),
      },
    ],
  },
  { path: "/login", element: <Login /> },
]);
export default router;
