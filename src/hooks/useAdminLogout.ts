import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../app/hooks";
import { clearSession } from "../features/authSlice";
import { api } from "../services/api";
import { usePlatformLogoutMutation } from "../services/authApi";
import { clearStoredSession } from "../services/sessionStorage";
import { notifications } from "@mantine/notifications";
import { apiError } from "../util/apiError";
export default function useAdminLogout() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [revoke, { isLoading }] = usePlatformLogoutMutation();
  const signOut = async () => {
    try {
      await revoke().unwrap();
    } catch (error) {
      notifications.show({ color: "red", message: apiError(error) });
    } finally {
      clearStoredSession();
      dispatch(clearSession());
      dispatch(api.util.resetApiState());
      await navigate("/login", { replace: true });
    }
  };
  return { signOut, isLoading };
}
