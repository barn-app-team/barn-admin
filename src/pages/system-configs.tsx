import { Button, TextInput } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useState } from "react";
import { usePermission } from "../app/hooks";
import DataTable from "../components/DataTable";
import Loading from "../components/Loading";
import PageHeader from "../components/PageHeader";
import { QueryError } from "../components/Platform/QueryError";
import {
  useCreateSystemConfigMutation,
  useDeleteSystemConfigMutation,
  useSystemConfigsQuery,
  useUpdateSystemConfigMutation,
} from "../services/managementApi";
import type { SystemConfig } from "../services/platformTypes";
import { apiError } from "../util/apiError";

function ConfigRow({
  config,
  editable,
}: {
  config: SystemConfig;
  editable: boolean;
}) {
  const [value, setValue] = useState(config.value);
  const [update, { isLoading: isUpdating }] = useUpdateSystemConfigMutation();
  const [remove, { isLoading: isDeleting }] = useDeleteSystemConfigMutation();

  const save = async () => {
    try {
      await update({ id: config.id, value }).unwrap();
      notifications.show({ color: "green", message: "Configuration updated" });
    } catch (error) {
      notifications.show({ color: "red", message: apiError(error) });
    }
  };

  const deleteConfig = async () => {
    if (!window.confirm(`Delete the “${config.key}” configuration?`)) return;

    try {
      const response = await remove(config.id).unwrap();
      notifications.show({ color: "green", message: response.message });
    } catch (error) {
      notifications.show({ color: "red", message: apiError(error) });
    }
  };

  return (
    <tr>
      <td>{config.key}</td>
      <td>
        {editable ? (
          <TextInput
            aria-label={`${config.key} value`}
            value={value}
            onChange={(event) => setValue(event.currentTarget.value)}
          />
        ) : (
          config.value
        )}
      </td>
      {editable && (
        <td>
          <div className="flex gap-2">
            <Button size="xs" loading={isUpdating} onClick={() => void save()}>
              Save
            </Button>
            <Button
              size="xs"
              color="red"
              variant="outline"
              loading={isDeleting}
              onClick={() => void deleteConfig()}
            >
              Delete
            </Button>
          </div>
        </td>
      )}
    </tr>
  );
}

export default function SystemConfigs() {
  const canManage = usePermission("manage-system-configs");
  const { data, isLoading, error, refetch } = useSystemConfigsQuery();
  const [create, { isLoading: isCreating }] = useCreateSystemConfigMutation();
  const [key, setKey] = useState("");
  const [value, setValue] = useState("");

  const createConfig = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      await create({ key, value }).unwrap();
      setKey("");
      setValue("");
      notifications.show({ color: "green", message: "Configuration created" });
    } catch (error) {
      notifications.show({ color: "red", message: apiError(error) });
    }
  };

  if (error) return <QueryError error={error} retry={refetch} />;
  if (isLoading || !data) return <Loading />;

  return (
    <div className="space-y-6">
      <PageHeader title="System configurations" />
      {canManage && (
        <form
          className="grid items-end gap-4 rounded-xl bg-white p-6 md:grid-cols-[1fr_2fr_auto]"
          onSubmit={(event) => void createConfig(event)}
        >
          <TextInput
            name="key"
            label="Key"
            required
            value={key}
            onChange={(event) => setKey(event.currentTarget.value)}
          />
          <TextInput
            name="value"
            label="Value"
            required
            value={value}
            onChange={(event) => setValue(event.currentTarget.value)}
          />
          <Button type="submit" loading={isCreating}>
            Add configuration
          </Button>
        </form>
      )}
      <DataTable
        label="System configurations"
        headers={canManage ? ["Key", "Value", "Actions"] : ["Key", "Value"]}
        rows={data.map((config) => (
          <ConfigRow key={config.id} config={config} editable={canManage} />
        ))}
      />
    </div>
  );
}
