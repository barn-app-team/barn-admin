import { Button, PasswordInput, TextInput } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconDeviceFloppy, IconKey } from "@tabler/icons-react";
import { useState } from "react";
import Loading from "../components/Loading";
import { QueryError } from "../components/Platform/QueryError";
import { useProfileQuery, useUpdateProfileMutation } from "../services/authApi";
import type { Admin } from "../services/platformTypes";
import { apiError } from "../util/apiError";

type AccountFormsProps = {
  admin: Admin;
};

function AccountForms({ admin }: AccountFormsProps) {
  const [update, { isLoading }] = useUpdateProfileMutation();
  const [profile, setProfile] = useState({
    name: admin.name,
    email: admin.email,
  });
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");

  const updateProfileField = (field: "name" | "email", value: string) => {
    setProfile((current) => ({ ...current, [field]: value }));
  };

  const saveProfile = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      const response = await update(profile).unwrap();
      setProfile({ name: response.data.name, email: response.data.email });
      notifications.show({ color: "green", message: response.message });
    } catch (error) {
      notifications.show({ color: "red", message: apiError(error) });
    }
  };

  const changePassword = async (event: React.FormEvent) => {
    event.preventDefault();

    if (password !== confirmation) {
      notifications.show({ color: "red", message: "Passwords must match" });
      return;
    }

    try {
      const response = await update({
        password,
        password_confirmation: confirmation,
      }).unwrap();
      setPassword("");
      setConfirmation("");
      notifications.show({ color: "green", message: response.message });
    } catch (error) {
      notifications.show({ color: "red", message: apiError(error) });
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold">Account settings</h1>
      <form
        onSubmit={(event) => void saveProfile(event)}
        className="admin-panel space-y-4 p-6"
      >
        <h2 className="font-bold">Profile</h2>
        <TextInput
          required
          name="name"
          autoComplete="name"
          label="Name"
          value={profile.name}
          onChange={(event) =>
            updateProfileField("name", event.currentTarget.value)
          }
        />
        <TextInput
          required
          name="email"
          autoComplete="email"
          label="Email"
          type="email"
          spellCheck={false}
          value={profile.email}
          onChange={(event) =>
            updateProfileField("email", event.currentTarget.value)
          }
        />
        <Button
          type="submit"
          loading={isLoading}
          leftIcon={<IconDeviceFloppy size={16} aria-hidden="true" />}
        >
          Save profile
        </Button>
      </form>
      <form
        onSubmit={(event) => void changePassword(event)}
        className="admin-panel space-y-4 p-6"
      >
        <h2 className="font-bold">Change password</h2>
        <PasswordInput
          required
          name="new_password"
          autoComplete="new-password"
          label="New password"
          minLength={8}
          value={password}
          onChange={(event) => setPassword(event.currentTarget.value)}
        />
        <PasswordInput
          required
          name="new_password_confirmation"
          autoComplete="new-password"
          label="Confirm new password"
          minLength={8}
          value={confirmation}
          onChange={(event) => setConfirmation(event.currentTarget.value)}
        />
        <Button
          type="submit"
          loading={isLoading}
          leftIcon={<IconKey size={16} aria-hidden="true" />}
        >
          Change password
        </Button>
      </form>
    </div>
  );
}

export default function Settings() {
  const { data, isLoading, error, refetch } = useProfileQuery();

  if (isLoading) return <Loading />;
  if (error) return <QueryError error={error} retry={refetch} />;
  if (!data) return null;

  return <AccountForms admin={data.data} />;
}
