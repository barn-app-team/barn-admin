import { Badge, Button } from "@mantine/core";
import { Link } from "react-router-dom";
import { IconLock, IconPencil, IconPlus } from "@tabler/icons-react";
import DataTable from "../components/DataTable";
import { usePlatformRolesQuery } from "../services/accessApi";
import Loading from "../components/Loading";
import { QueryError } from "../components/Platform/QueryError";
import PageHeader from "../components/PageHeader";
import { usePermission } from "../app/hooks";
import TagList from "../components/TagList";
import { SUPER_ADMIN_ROLE } from "../util/permissions";
const Roles = () => {
  const canCreateRoles = usePermission("create-roles");
  const canEditRoles = usePermission("edit-roles");
  const canManagePermissions = usePermission("manage-permissions");
  const canCreate = canCreateRoles && canManagePermissions;
  const canEdit = canEditRoles && canManagePermissions;
  const { data, isLoading, error, refetch } = usePlatformRolesQuery();
  if (isLoading) return <Loading />;
  if (error) return <QueryError error={error} retry={refetch} />;
  if (!data) return null;
  return (
    <div className="space-y-6">
      <PageHeader title="Roles">
        {canCreate && (
          <Button
            component={Link}
            to="/roles/new"
            leftIcon={<IconPlus size={16} aria-hidden="true" />}
          >
            Create role
          </Button>
        )}
      </PageHeader>
      <DataTable
        label="Roles"
        headers={["Name", "Permissions", "Actions"]}
        rows={data.data.map((role) => (
          <tr key={role.id}>
            <td>
              <TagList values={[role.name]} />
            </td>
            <td>
              <Badge color="gray" variant="light" tt="none">
                {role.permissions.length} permission
                {role.permissions.length === 1 ? "" : "s"}
              </Badge>
            </td>
            <td>
              {role.name === SUPER_ADMIN_ROLE ? (
                <Badge
                  color="blue"
                  variant="light"
                  tt="none"
                  leftSection={<IconLock size={12} aria-hidden="true" />}
                >
                  Protected
                </Badge>
              ) : canEdit ? (
                <Button
                  component={Link}
                  to={`/roles/${role.id}`}
                  variant="subtle"
                  leftIcon={<IconPencil size={16} aria-hidden="true" />}
                >
                  Edit
                </Button>
              ) : (
                "—"
              )}
            </td>
          </tr>
        ))}
      />
    </div>
  );
};
export default Roles;
