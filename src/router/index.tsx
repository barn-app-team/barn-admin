import { createBrowserRouter } from "react-router-dom";
import type { ComponentType } from "react";
import Protected from "../components/Auth/Protected";
import Login from "../pages/login";
import Root from "../pages/root";
import ErrorPage from "../pages/error-page";
import PermissionGate from "../components/Auth/PermissionGate";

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
      {
        element: <PermissionGate allOf={["view-users"]} />,
        children: [
          { path: "users", lazy: lazyPage(() => import("../pages/users")) },
          {
            path: "users/:id",
            lazy: lazyPage(() => import("../pages/user-details")),
          },
        ],
      },
      {
        element: <PermissionGate allOf={["view-barns"]} />,
        children: [
          { path: "barns", lazy: lazyPage(() => import("../pages/barns")) },
          {
            path: "barns/:id",
            lazy: lazyPage(() => import("../pages/barn-details")),
          },
        ],
      },
      {
        element: <PermissionGate allOf={["view-transactions"]} />,
        children: [
          {
            path: "transactions",
            lazy: lazyPage(() => import("../pages/transactions")),
          },
          {
            path: "transactions/:id",
            lazy: lazyPage(() => import("../pages/admin-transaction-details")),
          },
        ],
      },
      {
        element: <PermissionGate allOf={["view-withdrawals"]} />,
        children: [
          { path: "payouts", lazy: lazyPage(() => import("../pages/payouts")) },
          {
            path: "payouts/:id",
            lazy: lazyPage(() => import("../pages/payout-details")),
          },
        ],
      },
      {
        element: <PermissionGate allOf={["view-roles"]} />,
        children: [
          { path: "roles", lazy: lazyPage(() => import("../pages/roles")) },
        ],
      },
      {
        element: (
          <PermissionGate allOf={["create-roles", "manage-permissions"]} />
        ),
        children: [
          {
            path: "roles/new",
            lazy: lazyPage(() => import("../pages/new-role")),
          },
        ],
      },
      {
        element: (
          <PermissionGate
            allOf={["view-roles", "edit-roles", "manage-permissions"]}
          />
        ),
        children: [
          {
            path: "roles/:id",
            lazy: lazyPage(() => import("../pages/update-role")),
          },
        ],
      },
      {
        element: <PermissionGate allOf={["view-admins"]} />,
        children: [
          { path: "teams", lazy: lazyPage(() => import("../pages/team")) },
        ],
      },
      {
        element: <PermissionGate allOf={["create-admins", "view-roles"]} />,
        children: [
          {
            path: "teams/new",
            lazy: lazyPage(() => import("../pages/invite-team-member")),
          },
        ],
      },
      {
        element: (
          <PermissionGate
            allOf={["view-admins", "edit-admins", "view-roles"]}
          />
        ),
        children: [
          {
            path: "teams/:id",
            lazy: lazyPage(() => import("../pages/team-member-details")),
          },
        ],
      },
      {
        element: <PermissionGate allOf={["view-system-configs"]} />,
        children: [
          {
            path: "configs",
            lazy: lazyPage(() => import("../pages/system-configs")),
          },
        ],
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
