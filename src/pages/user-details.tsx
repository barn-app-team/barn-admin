import { Button, Modal, TextInput } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import {
  IconDeviceFloppy,
  IconPencil,
  IconUserOff,
  IconX,
} from "@tabler/icons-react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Loading from "../components/Loading";
import { Details } from "../components/Platform/Details";
import { QueryError } from "../components/Platform/QueryError";
import {
  useDeactivatePlatformUserMutation,
  usePlatformUserQuery,
  useUpdatePlatformUserMutation,
} from "../services/managementApi";
import type {
  PlatformUser,
  PlatformUserDetails,
} from "../services/platformTypes";
import { apiError } from "../util/apiError";
import formatCurrency from "../util/formatCurrency";
import { formatDate } from "../util/formatDate";
import { usePermission } from "../app/hooks";
import ConfirmationDialog from "../components/ConfirmationDialog";
import StatusBadge from "../components/StatusBadge";
import { formatLabel } from "../util/formatLabel";

type UserForm = {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
};

const fields: Array<keyof UserForm> = [
  "first_name",
  "last_name",
  "email",
  "phone",
];

function formFromUser(user: PlatformUser): UserForm {
  return {
    first_name: user.first_name,
    last_name: user.last_name,
    email: user.email,
    phone: user.phone ?? "",
  };
}

function UserDetailsContent({ user }: { user: PlatformUserDetails }) {
  const navigate = useNavigate();
  const canEdit = usePermission("edit-users");
  const canDelete = usePermission("delete-users");
  const [form, setForm] = useState(() => formFromUser(user));
  const [editing, setEditing] = useState(false);
  const [deactivating, setDeactivating] = useState(false);
  const [update, { isLoading: isSaving }] = useUpdatePlatformUserMutation();
  const [deactivate, { isLoading: isDeactivating }] =
    useDeactivatePlatformUserMutation();

  const updateField = (field: keyof UserForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const save = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      const response = await update({
        id: user.id,
        data: { ...form, phone: form.phone || undefined },
      }).unwrap();
      setForm(formFromUser(response.data));
      setEditing(false);
      notifications.show({ color: "green", message: response.message });
    } catch (error) {
      notifications.show({ color: "red", message: apiError(error) });
    }
  };

  const deactivateUser = async () => {
    try {
      const response = await deactivate(user.id).unwrap();
      notifications.show({ color: "green", message: response.message });
      await navigate("/users");
    } catch (error) {
      notifications.show({ color: "red", message: apiError(error) });
    }
  };

  return (
    <Details
      title={user.full_name}
      back="/users"
      fields={[
        ["Email", user.email],
        ["Phone", user.phone],
        [
          "Email verification",
          <StatusBadge
            value={user.email_verified ? "verified" : "unverified"}
            label={user.email_verified ? "Verified" : "Not verified"}
          />,
        ],
        [
          "KYC verification",
          <StatusBadge
            value={user.kyc_verified ? "verified" : "unverified"}
            label={user.kyc_verified ? "Verified" : "Not verified"}
          />,
        ],
        [
          "Wallet balance",
          user.wallet_balance == null
            ? "—"
            : formatCurrency(Number(user.wallet_balance)),
        ],
        [
          "Total contributions",
          formatCurrency(Number(user.total_contributions)),
        ],
        ["Barns", user.barns_count],
        ["Joined", formatDate(user.created_at, true)],
      ]}
      actions={
        (canEdit || canDelete) && (
          <div className="flex gap-2">
            {canEdit && (
              <Button
                leftIcon={<IconPencil size={16} aria-hidden="true" />}
                onClick={() => {
                  setForm(formFromUser(user));
                  setEditing(true);
                }}
              >
                Edit user
              </Button>
            )}
            {canDelete && (
              <Button
                color="red"
                variant="outline"
                leftIcon={<IconUserOff size={16} aria-hidden="true" />}
                onClick={() => setDeactivating(true)}
              >
                Deactivate user
              </Button>
            )}
          </div>
        )
      }
    >
      <Modal
        opened={editing}
        onClose={() => setEditing(false)}
        title="Edit user"
        size="lg"
        centered
      >
        <form onSubmit={(event) => void save(event)} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {fields.map((field) => (
              <TextInput
                key={field}
                required={field !== "phone"}
                name={field}
                autoComplete={
                  field === "first_name"
                    ? "given-name"
                    : field === "last_name"
                      ? "family-name"
                      : field === "email"
                        ? "email"
                        : "tel"
                }
                label={formatLabel(field)}
                spellCheck={field === "email" ? false : undefined}
                type={
                  field === "email"
                    ? "email"
                    : field === "phone"
                      ? "tel"
                      : "text"
                }
                value={form[field]}
                onChange={(event) =>
                  updateField(field, event.currentTarget.value)
                }
              />
            ))}
          </div>
          <div className="flex justify-end gap-2">
            <Button
              variant="default"
              disabled={isSaving}
              leftIcon={<IconX size={16} aria-hidden="true" />}
              onClick={() => setEditing(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              loading={isSaving}
              leftIcon={<IconDeviceFloppy size={16} aria-hidden="true" />}
            >
              Save changes
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmationDialog
        opened={deactivating}
        title="Deactivate user"
        confirmLabel="Deactivate user"
        confirmColor="red"
        confirmIcon={<IconUserOff size={16} aria-hidden="true" />}
        loading={isDeactivating}
        onClose={() => setDeactivating(false)}
        onConfirm={() => void deactivateUser()}
      >
        Deactivate this user? Their account will be disabled and can be restored
        from the users list.
      </ConfirmationDialog>
      <h2 className="font-bold">Recent transactions</h2>
      <div className="admin-panel p-4">
        {user.recent_transactions.length ? (
          user.recent_transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex justify-between border-b border-gray-200 py-3 last:border-b-0"
            >
              <div className="flex items-center gap-2">
                <span>{formatLabel(transaction.type)}</span>
                <StatusBadge value={transaction.status} />
              </div>
              <span>{formatCurrency(transaction.amount)}</span>
            </div>
          ))
        ) : (
          <p>No transactions yet</p>
        )}
      </div>
    </Details>
  );
}

export default function UserDetails() {
  const { id = "" } = useParams();
  const { data, isLoading, error, refetch } = usePlatformUserQuery(id);

  if (isLoading) return <Loading />;
  if (error) return <QueryError error={error} retry={refetch} />;
  if (!data) return null;

  return <UserDetailsContent user={data.data} />;
}
