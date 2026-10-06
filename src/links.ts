import {
  IconBuildingBank,
  IconHome,
  IconMoneybag,
  IconReceipt,
  IconSettings,
  IconShieldLock,
  IconUsers,
} from "@tabler/icons-react";
import type { Icon } from "@tabler/icons-react";

export type NavigationItem = {
  label: string;
  icon: Icon;
  link: string;
  permission?: string;
};

export const mainLinks: NavigationItem[] = [
  { label: "Dashboard", icon: IconHome, link: "/" },
  {
    label: "Barns",
    icon: IconBuildingBank,
    link: "/barns",
    permission: "view-barns",
  },
  { label: "Users", icon: IconUsers, link: "/users", permission: "view-users" },
  {
    label: "Transactions",
    icon: IconReceipt,
    link: "/transactions",
    permission: "view-transactions",
  },
  {
    label: "Payouts",
    icon: IconMoneybag,
    link: "/payouts",
    permission: "view-withdrawals",
  },
  {
    label: "Roles",
    icon: IconShieldLock,
    link: "/roles",
    permission: "view-roles",
  },
  { label: "Team", icon: IconUsers, link: "/teams", permission: "view-admins" },
  {
    label: "System configs",
    icon: IconSettings,
    link: "/configs",
    permission: "view-system-configs",
  },
];

export const accountLinks: NavigationItem[] = [
  { label: "Settings", icon: IconSettings, link: "/settings" },
];
