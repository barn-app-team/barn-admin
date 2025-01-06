import { Button, Divider, PasswordInput, Stack } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useRef } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import FBCard from "../components/Core/FBCard";
import { EmailIcon } from "../components/CustomIcons";
import AuthNavbar from "../components/Navbar/AuthNavbar";
import FBInput from "../components/Utilities/FBInput";
import { useLoginMutation } from "../services/authApi";
import { setAuthState, setToken } from "../features/authSlice";
import { mainLinks, otherLinks } from "../links";
import { getPermissionActionForLabel } from "../util/filterLinksByPermissions";

const getFirstAccessibleRoute = (permissions: any) => {
  const allLinks = [...mainLinks, ...otherLinks];

  for (const link of allLinks) {
    if (link.link) {
      const action = getPermissionActionForLabel(link.label);
      if (permissions.includes(action)) {
        return link.link;
      }
    }
  }

  return null;
};

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const [login, { isLoading }] = useLoginMutation();

  const submitHandler = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const email = emailRef.current?.value || "";
    const password = passwordRef.current?.value || "";
    try {
      const { data } = await login({ email, password }).unwrap();

      const token = data.token;
      const user = data.user;

      const userPermissions = user.permissions || [];

      const firstAccessibleRoute = getFirstAccessibleRoute(userPermissions);

      if (firstAccessibleRoute === null) {
        return notifications.show({
          color: "red",
          message:
            "Access Denied. You do not have permission to access any routes.",
        });
      }

      localStorage.setItem("token", JSON.stringify(token));
      localStorage.setItem("user", JSON.stringify(user));

      dispatch(setToken(token));
      dispatch(setAuthState(user));

      navigate(firstAccessibleRoute, { replace: true });
    } catch (err: any) {
      notifications.show({
        color: "red",
        message: err?.data?.error || "Error logging in",
      });
    }
  };

  return (
    <>
      <AuthNavbar />
      <main className="bg-[#F7F9FC] h-[calc(100vh_-_77px)] p-4 lg:p-10">
        <section className="flex justify-center items-center">
          <FBCard width={550}>
            <div className="mb-6">
              <h3 className="text-center font-bold text-xl lg:text-2xl">
                Sign in
              </h3>
              <p className="text-center text-[var(--grey-color)] text-sm mt-2">
                Enter your credentials to access the admin Dashboard
              </p>
            </div>

            <form onSubmit={submitHandler}>
              <Stack spacing={20}>
                <FBInput
                  ref={emailRef}
                  type="email"
                  autoComplete="email"
                  label="Email"
                  placeholder="Enter your email"
                  required
                  rightSection={<EmailIcon />}
                />

                <PasswordInput
                  label="Password"
                  required
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  ref={passwordRef}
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

                <Divider />

                <div className="space-y-6">
                  <Button
                    className="h-[3rem] bg-[var(--primary-color)] w-[100%] hover:bg-[var(--primary-color)] hover:opacity-80"
                    type="submit"
                    loading={isLoading}
                  >
                    Sign In
                  </Button>
                </div>
              </Stack>
            </form>
          </FBCard>
        </section>
      </main>
    </>
  );
};

export default Login;
