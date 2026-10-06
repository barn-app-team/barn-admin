import { Button, Paper, PasswordInput, Stack, TextInput } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconAt, IconLogin } from "@tabler/icons-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../app/hooks";
import AuthNavbar from "../components/Navbar/AuthNavbar";
import { setSession } from "../features/authSlice";
import { api } from "../services/api";
import { usePlatformLoginMutation } from "../services/authApi";
import { storeSession } from "../services/sessionStorage";
import { apiError } from "../util/apiError";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [login, { isLoading }] = usePlatformLoginMutation();

  const updateCredential = (field: "email" | "password", value: string) => {
    setCredentials((current) => ({ ...current, [field]: value }));
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      const response = await login(credentials).unwrap();
      storeSession({ token: response.data.token, user: response.data.admin });
      dispatch(api.util.resetApiState());
      dispatch(
        setSession({ token: response.data.token, user: response.data.admin }),
      );
      await navigate("/", { replace: true });
    } catch (error) {
      notifications.show({ color: "red", message: apiError(error) });
    }
  };

  return (
    <>
      <AuthNavbar />
      <main
        id="main-content"
        className="flex min-h-[calc(100vh-69px)] items-center justify-center p-4"
        tabIndex={-1}
      >
        <Paper className="admin-panel w-full max-w-lg" p="xl" radius="md">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold">Sign in</h1>
            <p className="mt-2 text-sm text-gray-500">
              Enter your admin credentials to continue.
            </p>
          </div>

          <form onSubmit={(event) => void submit(event)}>
            <Stack spacing="md">
              <TextInput
                name="email"
                label="Email"
                type="email"
                autoComplete="email"
                spellCheck={false}
                icon={<IconAt size={18} />}
                required
                value={credentials.email}
                onChange={(event) =>
                  updateCredential("email", event.currentTarget.value)
                }
              />
              <PasswordInput
                name="password"
                label="Password"
                autoComplete="current-password"
                required
                value={credentials.password}
                onChange={(event) =>
                  updateCredential("password", event.currentTarget.value)
                }
              />
              <Button
                type="submit"
                loading={isLoading}
                leftIcon={<IconLogin size={16} aria-hidden="true" />}
                fullWidth
              >
                Sign in
              </Button>
            </Stack>
          </form>
        </Paper>
      </main>
    </>
  );
};

export default Login;
