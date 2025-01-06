import { createBrowserRouter } from "react-router-dom";
// import Protected from "../components/Auth/Protected";
import Dashboard from "../pages/dashboard";
import Login from "../pages/login";
import Menu from "../pages/menu";
import OrderDetails from "../pages/order-details";
import Orders from "../pages/orders";
import Root from "../pages/root";
import Settings from "../pages/settings";
import Vendors from "../pages/users";
import ErrorPage from "../pages/error-page";
import RestaurantDetails from "../pages/restaurant-details";
import Donors from "../pages/donors";
import Locations from "../pages/locations";
import UserDetails from "../pages/user-details";
import Restaurants from "../pages/restaurants";
import UserOrders from "../pages/user-orders";
import UserMenu from "../pages/user-menu";
import UserDonations from "../pages/user-donations";
import Kyc from "../pages/kyc";
import Recipients from "../pages/recipients";
import TransactionDetails from "../pages/transaction-details";
import Transactions from "../pages/transactions";
import AdminTransactionDetails from "../pages/admin-transaction-details";
import Payouts from "../pages/payouts";
import PayoutDetails from "../pages/payout-details";
import Roles from "../pages/roles";
import NewRole from "../pages/new-role";
import UpdateRole from "../pages/update-role";
import Teams from "../pages/team";
import InviteTeamMember from "../pages/invite-team-member";
import TeamMemberDetails from "../pages/team-member-details";
import AcceptInvite from "../pages/accept-invite";
import Users from "../pages/users";
import Barns from "../pages/barns";

const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <ErrorPage />,
    element: (
      // <Protected>
      <Root />
      // {/* </Protected> */}
    ),
    children: [
      {
        index: true,
        path: "/",
        element: <Dashboard />,
      },
      {
        path: "/orders",
        element: <Orders />,
      },
      {
        path: "/orders/:id",
        element: <OrderDetails />,
      },
      {
        path: "/menu",
        element: <Menu />,
      },
      {
        path: "/vendors",
        element: <Vendors />,
      },
      {
        path: "/restaurants",
        element: <Restaurants />,
      },
      {
        path: "/restaurants/:id",
        element: <RestaurantDetails />,
      },
      {
        path: "/restaurants/:id/transactions/:transaction_id",
        element: <TransactionDetails />,
      },
      {
        path: "/recipients",
        element: <Recipients />,
      },
      {
        path: "/transactions",
        element: <Transactions />,
      },
      {
        path: "/transactions/:id",
        element: <AdminTransactionDetails />,
      },
      {
        path: "/payouts",
        element: <Payouts />,
      },
      {
        path: "/payouts/:id",
        element: <PayoutDetails />,
      },
      {
        path: "/kyc",
        element: <Kyc />,
      },
      {
        path: "/users",
        element: <Users />,
      },
      {
        path: "/barns",
        element: <Barns />,
      },
      {
        path: "/:user_type/users/:id",
        element: <UserDetails />,
      },
      {
        path: "/users/:id/orders",
        element: <UserOrders />,
      },
      {
        path: "/users/:id/donations",
        element: <UserDonations />,
      },
      {
        path: "/users/:id/menu",
        element: <UserMenu />,
      },
      {
        path: "/donors",
        element: <Donors />,
      },
      {
        path: "/locations",
        element: <Locations />,
      },
      {
        path: "/roles",
        element: <Roles />,
      },
      {
        path: "/roles/new",
        element: <NewRole />,
      },
      {
        path: "/roles/:id",
        element: <UpdateRole />,
      },
      {
        path: "/teams",
        element: <Teams />,
      },
      {
        path: "/teams/:id",
        element: <TeamMemberDetails />,
      },
      {
        path: "/teams/invite",
        element: <InviteTeamMember />,
      },
      {
        path: "/settings",
        element: <Settings />,
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/accept-invite",
    element: <AcceptInvite />,
  },
]);

export default router;
