import { useState } from "react";
import { Button, Checkbox, TextInput } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import { notifications } from "@mantine/notifications";
import { IconDeviceFloppy } from "@tabler/icons-react";
import {
  usePlatformPermissionsQuery,
  useCreatePlatformRoleMutation,
  useRenamePlatformRoleMutation,
  useAssignRolePermissionsMutation,
} from "../../services/accessApi";
import type { PlatformRole } from "../../services/platformTypes";
import Loading from "../Loading";
import { QueryError } from "./QueryError";
import { apiError } from "../../util/apiError";
import PageHeader from "../PageHeader";
import { formatLabel } from "../../util/formatLabel";

export default function RoleForm({ role }: { role?: PlatformRole }) {
  const navigate = useNavigate();
  const [name, setName] = useState(role?.name || "");
  const [selected, setSelected] = useState<string[]>(role?.permissions || []);
  const { data, isLoading, error, refetch } = usePlatformPermissionsQuery();
  const [create, createState] = useCreatePlatformRoleMutation();
  const [rename, renameState] = useRenamePlatformRoleMutation();
  const [assign, assignState] = useAssignRolePermissionsMutation();
  const isSaving =
    createState.isLoading || renameState.isLoading || assignState.isLoading;

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      if (role) {
        if (name !== role.name)
          await rename({ id: String(role.id), name }).unwrap();
        await assign({ id: String(role.id), permissions: selected }).unwrap();
      } else await create({ name, permissions: selected }).unwrap();
      notifications.show({
        color: "green",
        message: "Role saved successfully",
      });
      await navigate("/roles");
    } catch (error) {
      notifications.show({ color: "red", message: apiError(error) });
    }
  };
  if (isLoading) return <Loading />;
  if (error) return <QueryError error={error} retry={refetch} />;
  if (!data) return null;
  return (
    <div className="space-y-6">
      <PageHeader
        title={role ? "Update role" : "Create role"}
        backTo="/roles"
      />
      <form
        onSubmit={(event) => void save(event)}
        className="admin-panel space-y-6 p-6"
      >
        <TextInput
          name="role_name"
          autoComplete="off"
          label="Role name"
          required
          maxLength={255}
          value={name}
          onChange={(event) => setName(event.currentTarget.value)}
        />
        <h2 className="font-bold">Permissions</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {Object.entries(data.data).map(([group, permissions]) => (
            <fieldset
              key={group}
              className="space-y-3 rounded-lg border border-gray-200 p-4"
            >
              <legend className="px-2 font-medium">{formatLabel(group)}</legend>
              {permissions.map((permission) => (
                <Checkbox
                  key={permission}
                  name="permissions"
                  label={formatLabel(permission)}
                  checked={selected.includes(permission)}
                  onChange={(event) => {
                    const checked = event.currentTarget.checked;
                    setSelected((previous) =>
                      checked
                        ? [...previous, permission]
                        : previous.filter((value) => value !== permission),
                    );
                  }}
                />
              ))}
            </fieldset>
          ))}
        </div>
        <Button
          type="submit"
          loading={isSaving}
          leftIcon={<IconDeviceFloppy size={16} aria-hidden="true" />}
        >
          Save role
        </Button>
      </form>
    </div>
  );
}
