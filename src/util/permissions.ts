import type { Admin } from "../services/platformTypes";

export function hasPermission(admin: Admin, permission: string): boolean {
  const legacyFullAccess =
    admin.roles.length === 0 && admin.permissions.length === 0;

  return (
    admin.roles.includes("super-admin") ||
    legacyFullAccess ||
    admin.permissions.includes(permission)
  );
}

export function hasPermissions(admin: Admin, permissions: string[]): boolean {
  return permissions.every((permission) => hasPermission(admin, permission));
}
