import { Button, MultiSelect } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useState } from "react";
import { useParams } from "react-router-dom";
import Loading from "../components/Loading";
import { Details } from "../components/Platform/Details";
import { QueryError } from "../components/Platform/QueryError";
import {
  useAdminQuery,
  useAssignAdminRolesMutation,
  usePlatformRolesQuery,
} from "../services/accessApi";
import type { Admin } from "../services/platformTypes";
import { apiError } from "../util/apiError";

type AdminRolesFormProps = {
  admin: Admin;
  availableRoles: string[];
};

function AdminRolesForm({ admin, availableRoles }: AdminRolesFormProps) {
  const [roles, setRoles] = useState(admin.roles);
  const [assign, { isLoading }] = useAssignAdminRolesMutation();

  const save = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      const response = await assign({ id: String(admin.id), roles }).unwrap();
      notifications.show({ color: "green", message: response.message });
    } catch (error) {
      notifications.show({ color: "red", message: apiError(error) });
    }
  };

  return (
    <Details
      title={admin.name}
      back="/teams"
      fields={[
        ["Email", admin.email],
        ["Roles", admin.roles.join(", ") || "Unassigned"],
        ["Permissions", admin.permissions.join(", ") || "None"],
      ]}
    >
      <form
        onSubmit={(event) => void save(event)}
        className="space-y-4 rounded-xl bg-white p-6"
      >
        <MultiSelect
          name="roles"
          data={availableRoles}
          label="Roles"
          value={roles}
          onChange={setRoles}
        />
        <Button type="submit" loading={isLoading}>
          Save roles
        </Button>
      </form>
    </Details>
  );
}

export default function AdminDetails() {
  const { id = "" } = useParams();
  const adminQuery = useAdminQuery(id);
  const rolesQuery = usePlatformRolesQuery();

  if (adminQuery.isLoading || rolesQuery.isLoading) return <Loading />;
  if (adminQuery.error) {
    return <QueryError error={adminQuery.error} retry={adminQuery.refetch} />;
  }
  if (rolesQuery.error) {
    return <QueryError error={rolesQuery.error} retry={rolesQuery.refetch} />;
  }
  if (!adminQuery.data || !rolesQuery.data) return null;

  const availableRoles = rolesQuery.data.data
    .filter((role) => role.guard_name === "admin")
    .map((role) => role.name);

  return (
    <AdminRolesForm
      admin={adminQuery.data.data}
      availableRoles={availableRoles}
    />
  );
}
