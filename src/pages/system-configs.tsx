import { Button, Modal, Textarea, TextInput } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import {
  IconDeviceFloppy,
  IconPencil,
  IconPlus,
  IconTrash,
  IconX,
} from "@tabler/icons-react";
import { useState } from "react";
import { usePermission } from "../app/hooks";
import ConfirmationDialog from "../components/ConfirmationDialog";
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
import { formatLabel } from "../util/formatLabel";

export default function SystemConfigs() {
  const canManage = usePermission("manage-system-configs");
  const { data, isLoading, error, refetch } = useSystemConfigsQuery();
  const [create, { isLoading: isCreating }] = useCreateSystemConfigMutation();
  const [update, { isLoading: isUpdating }] = useUpdateSystemConfigMutation();
  const [remove, { isLoading: isDeleting }] = useDeleteSystemConfigMutation();
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<SystemConfig | null>(null);
  const [deleting, setDeleting] = useState<SystemConfig | null>(null);
  const [key, setKey] = useState("");
  const [value, setValue] = useState("");

  const openCreate = () => {
    setKey("");
    setValue("");
    setCreating(true);
  };

  const openEdit = (config: SystemConfig) => {
    setValue(config.value);
    setEditing(config);
  };

  const createConfig = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      const response = await create({ key, value }).unwrap();
      setCreating(false);
      notifications.show({ color: "green", message: response.message });
    } catch (error) {
      notifications.show({ color: "red", message: apiError(error) });
    }
  };

  const updateConfig = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!editing) return;

    try {
      const response = await update({ id: editing.id, value }).unwrap();
      setEditing(null);
      notifications.show({ color: "green", message: response.message });
    } catch (error) {
      notifications.show({ color: "red", message: apiError(error) });
    }
  };

  const deleteConfig = async () => {
    if (!deleting) return;

    try {
      const response = await remove(deleting.id).unwrap();
      setDeleting(null);
      notifications.show({ color: "green", message: response.message });
    } catch (error) {
      notifications.show({ color: "red", message: apiError(error) });
    }
  };

  if (error) return <QueryError error={error} retry={refetch} />;
  if (isLoading || !data) return <Loading />;

  return (
    <div className="space-y-6">
      <PageHeader title="System configurations">
        {canManage && (
          <Button
            leftIcon={<IconPlus size={16} aria-hidden="true" />}
            onClick={openCreate}
          >
            Add configuration
          </Button>
        )}
      </PageHeader>

      <DataTable
        label="System configurations"
        headers={canManage ? ["Key", "Value", "Actions"] : ["Key", "Value"]}
        rows={data.data.map((config) => (
          <tr key={config.id}>
            <td>
              <span className="block font-medium">
                {formatLabel(config.key)}
              </span>
              <code className="text-xs text-gray-500">{config.key}</code>
            </td>
            <td className="max-w-lg break-words">{config.value}</td>
            {canManage && (
              <td>
                <div className="flex gap-2">
                  <Button
                    size="xs"
                    variant="subtle"
                    leftIcon={<IconPencil size={16} aria-hidden="true" />}
                    onClick={() => openEdit(config)}
                  >
                    Edit
                  </Button>
                  <Button
                    size="xs"
                    color="red"
                    variant="subtle"
                    leftIcon={<IconTrash size={16} aria-hidden="true" />}
                    onClick={() => setDeleting(config)}
                  >
                    Delete
                  </Button>
                </div>
              </td>
            )}
          </tr>
        ))}
      />

      <Modal
        opened={creating}
        onClose={() => setCreating(false)}
        title="Add configuration"
        centered
      >
        <form
          className="space-y-4"
          onSubmit={(event) => void createConfig(event)}
        >
          <TextInput
            name="key"
            autoComplete="off"
            label="Key"
            required
            value={key}
            onChange={(event) => setKey(event.currentTarget.value)}
          />
          <Textarea
            name="value"
            autoComplete="off"
            label="Value"
            required
            minRows={3}
            value={value}
            onChange={(event) => setValue(event.currentTarget.value)}
          />
          <div className="flex justify-end gap-2">
            <Button
              variant="default"
              disabled={isCreating}
              leftIcon={<IconX size={16} aria-hidden="true" />}
              onClick={() => setCreating(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              loading={isCreating}
              leftIcon={<IconPlus size={16} aria-hidden="true" />}
            >
              Add configuration
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        opened={editing !== null}
        onClose={() => setEditing(null)}
        title={
          editing ? `Edit ${formatLabel(editing.key)}` : "Edit configuration"
        }
        centered
      >
        <form
          className="space-y-4"
          onSubmit={(event) => void updateConfig(event)}
        >
          <Textarea
            name="value"
            autoComplete="off"
            label="Value"
            required
            minRows={3}
            value={value}
            onChange={(event) => setValue(event.currentTarget.value)}
          />
          <div className="flex justify-end gap-2">
            <Button
              variant="default"
              disabled={isUpdating}
              leftIcon={<IconX size={16} aria-hidden="true" />}
              onClick={() => setEditing(null)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              loading={isUpdating}
              leftIcon={<IconDeviceFloppy size={16} aria-hidden="true" />}
            >
              Save changes
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmationDialog
        opened={deleting !== null}
        title="Delete configuration"
        confirmLabel="Delete configuration"
        confirmColor="red"
        confirmIcon={<IconTrash size={16} aria-hidden="true" />}
        loading={isDeleting}
        onClose={() => setDeleting(null)}
        onConfirm={() => void deleteConfig()}
      >
        Delete the “{deleting?.key}” configuration? This cannot be undone.
      </ConfirmationDialog>
    </div>
  );
}
