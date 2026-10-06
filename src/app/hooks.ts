import { useDispatch, useSelector } from "react-redux";
import type { TypedUseSelectorHook } from "react-redux";
import type { AppDispatch, RootState } from "./store";
import { hasPermission } from "../util/permissions";

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export function useCurrentAdmin() {
  const admin = useAppSelector((state) => state.auth.user);

  if (!admin)
    throw new Error("Authenticated admin is missing from the session");

  return admin;
}

export function usePermission(permission: string): boolean {
  return hasPermission(useCurrentAdmin(), permission);
}
