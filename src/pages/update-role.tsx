import { useParams } from "react-router-dom";
import RoleForm from "../components/Platform/RoleForm";
import { usePlatformRoleQuery } from "../services/accessApi";
import Loading from "../components/Loading";
import { QueryError } from "../components/Platform/QueryError";
import { Details } from "../components/Platform/Details";
import PermissionGroups from "../components/PermissionGroups";
import TagList from "../components/TagList";
import { formatLabel } from "../util/formatLabel";
import { SUPER_ADMIN_ROLE } from "../util/permissions";

export default function UpdateRole() {
  const { id = "" } = useParams();
  const { data, isLoading, error, refetch } = usePlatformRoleQuery(id);
  if (isLoading) return <Loading />;
  if (error) return <QueryError error={error} retry={refetch} />;
  if (!data) return null;

  const role = data.data;

  if (role.name === SUPER_ADMIN_ROLE) {
    return (
      <Details
        title={formatLabel(role.name)}
        back="/roles"
        fields={[
          ["Role", <TagList values={[role.name]} />],
          ["Guard", formatLabel(role.guard_name)],
          [
            "Permissions",
            <PermissionGroups permissions={role.permissions} />,
            true,
          ],
        ]}
      />
    );
  }

  return <RoleForm role={role} />;
}
