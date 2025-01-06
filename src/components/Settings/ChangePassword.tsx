import { useState } from "react";
import FBCard from "../Core/FBCard";
import FBButton from "../Utilities/FBButton";
import { notifications } from "@mantine/notifications";
import { useChangePasswordMutation } from "../../services/setting";
import { PasswordInput } from "@mantine/core";
import { useNavigate } from "react-router-dom";

const ChangePassword = () => {
  const navigate = useNavigate();
  const [changePassword, { isLoading }] = useChangePasswordMutation();

  const [form, setForm] = useState({
    current_password: "",
    new_password: "",
    new_password_confirmation: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev: any) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await changePassword(form).unwrap();
      notifications.show({
        color: "green",
        message: res?.data?.message || "Password updated successfully",
      });

      navigate("/login");
    } catch (error: any) {
      notifications.show({
        color: "red",
        message: error?.data?.error || "Error updating password",
      });
    }
  };

  return (
    <div>
      <FBCard className="!w-full">
        <form className="space-y-10" onSubmit={handleSubmit}>
          <PasswordInput
            label="Current Password"
            name="current_password"
            value={form.current_password}
            onChange={handleChange}
            autoComplete="current-password"
            placeholder="Enter your current password"
            required
            withAsterisk={false}
            styles={{
              label: {
                marginBottom: "0.5rem",
                color: "var(--grey-color-600)",
              },
              input: {
                height: "3rem",
                borderColor: "var(--grey-color-300)",
              },
            }}
          />
          <PasswordInput
            label="New password"
            name="new_password"
            value={form.new_password}
            onChange={handleChange}
            autoComplete="new-password"
            placeholder="Enter your new password"
            required
            withAsterisk={false}
            styles={{
              label: {
                marginBottom: "0.5rem",
                color: "var(--grey-color-600)",
              },
              input: {
                height: "3rem",
                borderColor: "var(--grey-color-300)",
              },
            }}
          />
          <PasswordInput
            label="Confirm new password"
            name="new_password_confirmation"
            value={form.new_password_confirmation}
            onChange={handleChange}
            autoComplete="new-password"
            placeholder="Confirm your new password"
            required
            withAsterisk={false}
            styles={{
              label: {
                marginBottom: "0.5rem",
                color: "var(--grey-color-600)",
              },
              input: {
                height: "3rem",
                borderColor: "var(--grey-color-300)",
              },
            }}
          />

          <FBButton
            className="w-full"
            size="lg"
            type="submit"
            loading={isLoading}
          >
            Change
          </FBButton>
        </form>
      </FBCard>
    </div>
  );
};

export default ChangePassword;
