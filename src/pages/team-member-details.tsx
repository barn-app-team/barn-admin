import { Button, Modal, MultiSelect } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconDeviceFloppy, IconShield, IconX } from "@tabler/icons-react";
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
import PermissionGroups from "../components/PermissionGroups";
import TagList from "../components/TagList";
import { formatLabel } from "../util/formatLabel";
import { isSuperAdmin } from "../util/permissions";

type AdminRolesFormProps = {
  admin: Admin;
  availableRoles: { value: string; label: string }[];
};

function AdminRolesForm({ admin, availableRoles }: AdminRolesFormProps) {
  const protectedAdmin = isSuperAdmin(admin);
  const [roles, setRoles] = useState(admin.roles);
  const [editing, setEditing] = useState(false);
  const [assign, { isLoading }] = useAssignAdminRolesMutation();

  const save = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      const response = await assign({ id: String(admin.id), roles }).unwrap();
      setEditing(false);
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
        ["Roles", <TagList values={admin.roles} emptyLabel="Unassigned" />],
        [
          "Permissions",
          <PermissionGroups permissions={admin.permissions} />,
          true,
        ],
      ]}
      actions={
        protectedAdmin ? undefined : (
          <Button
            leftIcon={<IconShield size={16} aria-hidden="true" />}
            onClick={() => {
              setRoles(admin.roles);
              setEditing(true);
            }}
          >
            Edit roles
          </Button>
        )
      }
    >
      <Modal
        opened={editing}
        onClose={() => setEditing(false)}
        title="Edit admin roles"
        centered
      >
        <form onSubmit={(event) => void save(event)} className="space-y-4">
          <MultiSelect
            name="roles"
            data={availableRoles}
            label="Roles"
            value={roles}
            onChange={setRoles}
            withinPortal
            dropdownPosition="bottom"
            zIndex={300}
          />
          <div className="flex justify-end gap-2">
            <Button
              variant="default"
              disabled={isLoading}
              leftIcon={<IconX size={16} aria-hidden="true" />}
              onClick={() => setEditing(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              loading={isLoading}
              leftIcon={<IconDeviceFloppy size={16} aria-hidden="true" />}
            >
              Save roles
            </Button>
          </div>
        </form>
      </Modal>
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
    .map((role) => ({ value: role.name, label: formatLabel(role.name) }));

  return (
    <AdminRolesForm
      admin={adminQuery.data.data}
      availableRoles={availableRoles}
    />
  );
}
