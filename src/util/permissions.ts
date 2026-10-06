import type { Admin } from "../services/platformTypes";

export const SUPER_ADMIN_ROLE = "super-admin";

export function isSuperAdmin(admin: Pick<Admin, "roles">): boolean {
  return admin.roles.includes(SUPER_ADMIN_ROLE);
}

export function hasPermission(admin: Admin, permission: string): boolean {
  return isSuperAdmin(admin) || admin.permissions.includes(permission);
}

export function hasPermissions(admin: Admin, permissions: string[]): boolean {
  return permissions.every((permission) => hasPermission(admin, permission));
}
