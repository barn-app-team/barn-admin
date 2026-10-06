import { useState } from "react";
import { Button, MultiSelect, PasswordInput, TextInput } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconUserPlus } from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";
import {
  usePlatformRolesQuery,
  useCreateAdminMutation,
} from "../services/accessApi";
import { QueryError } from "../components/Platform/QueryError";
import Loading from "../components/Loading";
import { apiError } from "../util/apiError";
import PageHeader from "../components/PageHeader";
import { formatLabel } from "../util/formatLabel";

type AdminForm = {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  roles: string[];
};

export default function CreateAdmin() {
  const navigate = useNavigate();
  const { data, isLoading, error, refetch } = usePlatformRolesQuery();
  const [create, { isLoading: saving }] = useCreateAdminMutation();
  const [form, setForm] = useState<AdminForm>({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
    roles: [],
  });

  function updateField<K extends keyof AdminForm>(
    field: K,
    value: AdminForm[K],
  ) {
    setForm((current) => ({ ...current, [field]: value }));
  }
  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    if (form.password !== form.password_confirmation) {
      notifications.show({ color: "red", message: "Passwords must match" });
      return;
    }
    try {
      const response = await create(form).unwrap();
      notifications.show({ color: "green", message: response.message });
      await navigate("/teams");
    } catch (error) {
      notifications.show({ color: "red", message: apiError(error) });
    }
  };
  if (isLoading) return <Loading />;
  if (error) return <QueryError error={error} retry={refetch} />;
  if (!data) return null;
  return (
    <div className="space-y-6">
      <PageHeader title="Add team admin" backTo="/teams" />
      <form
        onSubmit={(event) => void save(event)}
        className="admin-panel space-y-4 p-6"
      >
        <TextInput
          name="name"
          autoComplete="name"
          label="Name"
          required
          value={form.name}
          onChange={(event) => updateField("name", event.currentTarget.value)}
        />
        <TextInput
          name="email"
          autoComplete="email"
          label="Email"
          type="email"
          spellCheck={false}
          required
          value={form.email}
          onChange={(event) => updateField("email", event.currentTarget.value)}
        />
        <PasswordInput
          name="password"
          label="Password"
          autoComplete="new-password"
          minLength={8}
          required
          value={form.password}
          onChange={(event) =>
            updateField("password", event.currentTarget.value)
          }
        />
        <PasswordInput
          name="password_confirmation"
          label="Confirm password"
          autoComplete="new-password"
          minLength={8}
          required
          value={form.password_confirmation}
          onChange={(event) =>
            updateField("password_confirmation", event.currentTarget.value)
          }
        />
        <MultiSelect
          name="roles"
          label="Roles"
          data={data.data
            .filter((role) => role.guard_name === "admin")
            .map((role) => ({
              value: role.name,
              label: formatLabel(role.name),
            }))}
          value={form.roles}
          onChange={(roles) => updateField("roles", roles)}
          withinPortal
          dropdownPosition="bottom"
        />
        <Button
          type="submit"
          loading={saving}
          leftIcon={<IconUserPlus size={16} aria-hidden="true" />}
        >
          Create admin
        </Button>
      </form>
    </div>
  );
}
