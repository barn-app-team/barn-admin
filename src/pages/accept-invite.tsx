import { PasswordInput, Stack } from "@mantine/core";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import FBButton from "../components/Utilities/FBButton";
import FBInput from "../components/Utilities/FBInput";
import { useAcceptInviteMutation } from "../services/authApi";
import { notifications } from "@mantine/notifications";

interface FormData {
  first_name: string;
  last_name: string;
  password: string;
}

const AcceptInvite = () => {
  const navigate = useNavigate();
  const { search } = useLocation();

  const searchParams = new URLSearchParams(search);
  const token = searchParams.get("token");
  const email = searchParams.get("email");

  const [accept, { isLoading }] = useAcceptInviteMutation();

  const [formData, setFormData] = useState<FormData>({
    first_name: "",
    last_name: "",
    password: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const submitHandler = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      const res = await accept({ data: formData, token }).unwrap();

      notifications.show({
        color: "green",
        message: res?.message || "Invite accepted successfully",
      });
      navigate("/login", { replace: true });
    } catch (error: any) {
      notifications.show({
        color: "red",
        message: error?.data?.error || "Error accepting invite",
      });
    }
  };

  return (
    <div className="lg:mx-auto h-screen flex flex-col justify-center items-center">
      <div className="w-[500px] shadow p-4 bg-white">
        <Link to="/login">
          <div className="flex item-center justify-center">
            <img src="/logo.png" alt="logo" className="w-[150px]" />
          </div>
        </Link>
        <p className="text-center text-sm mt-4">
          Foodbank has invited you to become a member of the admin team.
        </p>

        <form className="mt-4" onSubmit={submitHandler}>
          <Stack spacing={20}>
            <FBInput
              name="first_name"
              label="First Name"
              placeholder="Input your first name"
              value={formData.first_name}
              onChange={handleInputChange}
              required
            />

            <FBInput
              name="last_name"
              label="Last Name"
              placeholder="Input your last name"
              value={formData.last_name}
              onChange={handleInputChange}
              required
            />

            <FBInput
              autoComplete="email"
              name="email"
              label="Email"
              type="email"
              placeholder="Input your email"
              value={email || ""}
              required
              disabled
              readOnly
            />

            <PasswordInput
              name="password"
              label="Password"
              placeholder="Input your password"
              value={formData.password}
              onChange={handleInputChange}
              required
              autoComplete="new-password"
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

            <FBButton type="submit" loading={isLoading} size="lg">
              Accept Invite
            </FBButton>
          </Stack>
        </form>
      </div>
    </div>
  );
};

export default AcceptInvite;
