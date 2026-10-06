import type { Admin } from "./platformTypes";

const TOKEN_KEY = "token";
const USER_KEY = "user";

type StoredSession = {
  token: string;
  user: Admin;
};

export function clearStoredSession(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function readStoredSession(): StoredSession | null {
  const storedToken = localStorage.getItem(TOKEN_KEY);
  const storedUser = localStorage.getItem(USER_KEY);

  if (!storedToken || !storedUser) return null;

  try {
    return {
      token: JSON.parse(storedToken) as string,
      user: JSON.parse(storedUser) as Admin,
    };
  } catch {
    clearStoredSession();
    return null;
  }
}

export function storeSession(session: StoredSession): void {
  localStorage.setItem(TOKEN_KEY, JSON.stringify(session.token));
  localStorage.setItem(USER_KEY, JSON.stringify(session.user));
}

export function storeAdmin(admin: Admin): void {
  localStorage.setItem(USER_KEY, JSON.stringify(admin));
}
