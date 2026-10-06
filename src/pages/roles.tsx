import { Button } from "@mantine/core";
import { Link } from "react-router-dom";
import DataTable from "../components/DataTable";
import { usePlatformRolesQuery } from "../services/accessApi";
import Loading from "../components/Loading";
import { QueryError } from "../components/Platform/QueryError";
import PageHeader from "../components/PageHeader";
import { usePermission } from "../app/hooks";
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
          <Button component={Link} to="/roles/new">
            Create role
          </Button>
        )}
      </PageHeader>
      <DataTable
        label="Roles"
        headers={["Name", "Permissions", "Actions"]}
        rows={data.data.map((role) => (
          <tr key={role.id}>
            <td>{role.name}</td>
            <td>{role.permissions.join(", ") || "None"}</td>
            <td>
              {canEdit ? (
                <Button
                  component={Link}
                  to={`/roles/${role.id}`}
                  variant="subtle"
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
