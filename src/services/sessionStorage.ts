import type { Admin } from "./platformTypes";

const TOKEN_KEY = "token";
const USER_KEY = "user";

type StoredSession = {
  token: string;
  user: Admin;
};

function isStringList(value: unknown): value is string[] {
  return (
    Array.isArray(value) && value.every((item) => typeof item === "string")
  );
}

function isAdmin(value: unknown): value is Admin {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "number" &&
    "name" in value &&
    typeof value.name === "string" &&
    "email" in value &&
    typeof value.email === "string" &&
    "roles" in value &&
    isStringList(value.roles) &&
    "permissions" in value &&
    isStringList(value.permissions)
  );
}

export function clearStoredSession(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function readStoredSession(): StoredSession | null {
  try {
    const token: unknown = JSON.parse(
      localStorage.getItem(TOKEN_KEY) ?? "null",
    );
    const user: unknown = JSON.parse(localStorage.getItem(USER_KEY) ?? "null");

    if (typeof token === "string" && token && isAdmin(user)) {
      return { token, user };
    }
  } catch {
    // Invalid persisted data is cleared below.
  }

  clearStoredSession();
  return null;
}

export function storeSession(session: StoredSession): void {
  localStorage.setItem(TOKEN_KEY, JSON.stringify(session.token));
  localStorage.setItem(USER_KEY, JSON.stringify(session.user));
}

export function storeAdmin(admin: Admin): void {
  localStorage.setItem(USER_KEY, JSON.stringify(admin));
}
