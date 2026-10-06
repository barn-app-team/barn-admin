import { Navigate, Outlet } from "react-router-dom";
import { useCurrentAdmin } from "../../app/hooks";
import { hasPermissions } from "../../util/permissions";

export default function PermissionGate({ allOf }: { allOf: string[] }) {
  const admin = useCurrentAdmin();

  return hasPermissions(admin, allOf) ? (
    <Outlet />
  ) : (
    <Navigate to="/" replace />
  );
}
