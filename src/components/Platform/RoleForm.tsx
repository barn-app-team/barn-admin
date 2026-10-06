import { useState } from "react";
import { Button, Checkbox, TextInput } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import { notifications } from "@mantine/notifications";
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
        className="space-y-6 rounded-xl bg-white p-6"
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
            <fieldset key={group} className="space-y-3 rounded-lg border p-4">
              <legend className="px-2 capitalize">{group}</legend>
              {permissions.map((permission) => (
                <Checkbox
                  key={permission}
                  name="permissions"
                  label={permission}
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
        <Button type="submit" loading={isSaving}>
          Save role
        </Button>
      </form>
    </div>
  );
}
