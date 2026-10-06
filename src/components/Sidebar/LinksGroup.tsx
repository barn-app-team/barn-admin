import { NavLink } from "react-router-dom";
import type { NavigationItem } from "../../links";

type NavigationLinkProps = NavigationItem & { onNavigate: () => void };

export function NavigationLink({
  icon: Icon,
  label,
  link,
  onNavigate,
}: NavigationLinkProps) {
  return (
    <NavLink
      to={link}
      end={link === "/"}
      onClick={onNavigate}
      className={({ isActive }) =>
        `mx-4 flex items-center gap-3 rounded-md px-3 py-3 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:outline-none ${
          isActive
            ? "bg-blue-50 font-medium text-gray-900"
            : "text-gray-500 hover:bg-gray-50 hover:text-blue-600"
        }`
      }
    >
      <Icon size={20} stroke={1.6} aria-hidden="true" />
      <span>{label}</span>
    </NavLink>
  );
}
