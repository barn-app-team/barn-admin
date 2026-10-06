import { ScrollArea } from "@mantine/core";
import { IconX } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { useCurrentAdmin } from "../../app/hooks";
import useAdminLogout from "../../hooks/useAdminLogout";
import { accountLinks, mainLinks } from "../../links";
import { NavigationLink } from "./LinksGroup";
import UserButton from "./UserButton";
import { hasPermission } from "../../util/permissions";

type SidebarProps = {
  opened: boolean;
  onClose: () => void;
};

function Sidebar({ opened, onClose }: SidebarProps) {
  const user = useCurrentAdmin();
  const { signOut, isLoading } = useAdminLogout();
  const navigation = mainLinks.filter(
    (item) => !item.permission || hasPermission(user, item.permission),
  );

  return (
    <>
      {opened && (
        <button
          type="button"
          aria-label="Close navigation"
          className="fixed inset-0 z-20 bg-black/40 md:hidden"
          onClick={onClose}
        />
      )}
      <aside
        id="primary-navigation"
        aria-label="Primary navigation"
        className={`fixed inset-y-0 left-0 z-30 w-[280px] border-r border-gray-200 bg-white md:sticky md:top-0 md:block ${
          opened ? "block" : "hidden"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex h-[68px] items-center justify-between px-5">
            <Link to="/" className="flex items-center gap-2" onClick={onClose}>
              <img src="/logo-icon.png" alt="" width="40" height="40" />
              <span className="text-xl font-semibold">BARN</span>
            </Link>
            <button
              type="button"
              className="rounded p-2 text-gray-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 md:hidden"
              onClick={onClose}
              aria-label="Close navigation"
            >
              <IconX aria-hidden="true" />
            </button>
          </div>

          <ScrollArea className="flex-1">
            <nav className="flex min-h-full flex-col gap-1 py-3">
              {navigation.map((item) => (
                <NavigationLink
                  key={item.link}
                  {...item}
                  onNavigate={onClose}
                />
              ))}
              <div className="mt-auto pt-8">
                {accountLinks.map((item) => (
                  <NavigationLink
                    key={item.link}
                    {...item}
                    onNavigate={onClose}
                  />
                ))}
              </div>
            </nav>
          </ScrollArea>

          <div className="border-t border-gray-200">
            <UserButton
              name={user.name}
              email={user.email}
              loading={isLoading}
              onLogout={() => void signOut()}
            />
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
