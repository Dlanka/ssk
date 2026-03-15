import type { AuthUser } from "@/types/user";

export type MenuVisibilityRule = {
  /** Show if user has ANY of these role IDs (e.g. 1=Super Admin, 3=Instructor). */
  roles?: number[];
  /** Show if user has this permission (e.g. "setup.view"). */
  permission?: string;
};

/**
 * Returns true if the user can view an item based on roles and/or permission.
 * No rule (undefined/empty) = visible to everyone.
 */
export function canViewMenuItem(
  user: Pick<AuthUser, "roles" | "permissions"> | null,
  rule: MenuVisibilityRule
): boolean {
  if (!user) return false;

  const hasNoRule = !rule.roles?.length && !rule.permission;
  if (hasNoRule) return true;

  if (rule.roles?.length) {
    const userRoleIds = user.roles ?? [];
    const hasRole = rule.roles.some((id) => userRoleIds.includes(id));
    if (!hasRole) return false;
  }

  if (rule.permission) {
    const perms = user.permissions ?? [];
    if (!perms.includes(rule.permission)) return false;
  }

  return true;
}
