import { Button, TextInput } from "@mantine/core";
import { notifications } from "@mantine/notifications";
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
      notifications.show({ color: "green", message: response.message });
    } catch (error) {
      notifications.show({ color: "red", message: apiError(error) });
    }
  };

  const deactivateUser = async () => {
    const confirmed = window.confirm(
      "Deactivate this user? Their account will be disabled and can be restored from the users list.",
    );
    if (!confirmed) return;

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
        ["Email verified", user.email_verified ? "Yes" : "No"],
        ["KYC verified", user.kyc_verified ? "Yes" : "No"],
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
    >
      {canEdit && (
        <form
          onSubmit={(event) => void save(event)}
          className="space-y-4 rounded-xl bg-white p-6"
        >
          <h2 className="font-bold">Edit user</h2>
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
                label={field.replace("_", " ")}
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
          <Button type="submit" loading={isSaving}>
            Save changes
          </Button>
        </form>
      )}
      {canDelete && (
        <Button
          color="red"
          loading={isDeactivating}
          variant="outline"
          onClick={() => void deactivateUser()}
        >
          Deactivate user
        </Button>
      )}
      <h2 className="font-bold">Recent transactions</h2>
      <div className="rounded-xl bg-white p-4">
        {user.recent_transactions.length ? (
          user.recent_transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex justify-between border-b py-3"
            >
              <span>
                {transaction.type} · {transaction.status}
              </span>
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
