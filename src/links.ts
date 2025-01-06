import {
  // IconCertificate,
  IconMoneybag,
  IconMouse,
  IconUsers,
} from "@tabler/icons-react";

import {
  // DonorIcon,
  // ElementsIcon,
  HomeIcon,
  MoneyIcon,
  ReceiptIcon,
  SettingsIcon,
  // ThinLocationIcon,
  // UserStrokeIcon,
  VendorIcon,
} from "./components/CustomIcons";

export const mainLinks = [
  {
    label: "Dashboard",
    icon: HomeIcon,
    link: "/",
  },
  { label: "Barns", icon: ReceiptIcon, link: "/barns" },
  // { label: "Menu Management", icon: ElementsIcon, link: "/menu" },
  { label: "Users", icon: VendorIcon, link: "/users" },
  // { label: "Recipients", icon: UserStrokeIcon, link: "/recipients" },
  // { label: "Donors", icon: DonorIcon, link: "/donors" },
  // { label: "KYC", icon: IconCertificate, link: "/kyc" },
  // { label: "Restaurants", icon: VendorIcon, link: "/restaurants" },
  { label: "Transactions", icon: MoneyIcon, link: "/transactions" },
  { label: "Payouts", icon: IconMoneybag, link: "/payouts" },
  { label: "Roles", icon: IconMouse, link: "/roles" },
  { label: "Teams", icon: IconUsers, link: "/teams" },
  // { label: "Locations", icon: ThinLocationIcon, link: "/locations" },
];

export const otherLinks = [
  { label: "Settings", icon: SettingsIcon, link: "/settings" },
];
