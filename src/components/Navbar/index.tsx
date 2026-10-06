import { Menu } from "@mantine/core";
import { IconLogout, IconMenu2, IconUserCircle } from "@tabler/icons-react";
import { useLocation } from "react-router-dom";
import { useCurrentAdmin } from "../../app/hooks";
import useAdminLogout from "../../hooks/useAdminLogout";
import TagList from "../TagList";

const sectionTitles: Record<string, string> = {
  barns: "Barns",
  configs: "System Configurations",
  payouts: "Payouts",
  roles: "Roles",
  settings: "Settings",
  teams: "Team",
  transactions: "Transactions",
  users: "Users",
};

function pageTitle(pathname: string): string {
  const section = pathname.split("/")[1];
  return sectionTitles[section] ?? "Admin Dashboard";
}

type NavbarProps = {
  navigationOpen: boolean;
  onOpenNavigation: () => void;
};

const Navbar = ({ navigationOpen, onOpenNavigation }: NavbarProps) => {
  const { pathname } = useLocation();
  const user = useCurrentAdmin();
  const { signOut, isLoading } = useAdminLogout();

  return (
    <header className="sticky top-0 z-20 border-b border-gray-200 bg-white">
      <div className="flex h-[68px] items-center justify-between px-5 lg:px-8">
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="rounded p-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 md:hidden"
            onClick={onOpenNavigation}
            aria-label="Open navigation"
            aria-controls="primary-navigation"
            aria-expanded={navigationOpen}
          >
            <IconMenu2 size={26} aria-hidden="true" />
          </button>
          <h1 className="text-lg font-semibold">{pageTitle(pathname)}</h1>
        </div>

        <Menu shadow="none" width={260} position="bottom-end">
          <Menu.Target>
            <button
              type="button"
              aria-label="Admin account"
              className="rounded-full p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
            >
              <IconUserCircle
                size={32}
                className="text-blue-500"
                aria-hidden="true"
              />
            </button>
          </Menu.Target>
          <Menu.Dropdown>
            <Menu.Label>{user.name}</Menu.Label>
            <div className="space-y-3 px-3 pb-3">
              <p className="truncate text-sm text-gray-600" title={user.email}>
                {user.email}
              </p>
              <TagList values={user.roles} emptyLabel="Unassigned" />
            </div>
            <Menu.Divider />
            <Menu.Item
              color="red"
              icon={<IconLogout size={16} aria-hidden="true" />}
              disabled={isLoading}
              onClick={() => void signOut()}
            >
              Log out
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </div>
    </header>
  );
};

export default Navbar;
