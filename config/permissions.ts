/**
 * SRS-aligned roles and permissions for auth/me and role-based UI.
 * Maps to backend auth/me response: roles[], permissions[].
 */

/** System-defined role IDs (SRS Section D – Roles & Permissions). Backend auth/me may return roles as these numbers. */
export const ROLES = {
  SUPER_ADMIN: 1,
  ORG_ADMIN: 2,
  INSTRUCTOR: 3,
  LEARNER: 4,
} as const;

export type RoleId = (typeof ROLES)[keyof typeof ROLES];

export const ROLE_IDS: RoleId[] = [
  ROLES.SUPER_ADMIN,
  ROLES.ORG_ADMIN,
  ROLES.INSTRUCTOR,
  ROLES.LEARNER,
];

/** Map role ID → display label (for UI). */
export const ROLE_LABELS: Record<RoleId, string> = {
  [ROLES.SUPER_ADMIN]: "Super Admin",
  [ROLES.ORG_ADMIN]: "Org Admin",
  [ROLES.INSTRUCTOR]: "Instructor",
  [ROLES.LEARNER]: "Learner",
};

/**
 * Permission areas from SRS: Setup, User Management, Course Management, Analytics, AI Tools.
 * Actions: view, add, edit, delete.
 * Format: <area>.<action>
 */
export type PermissionArea =
  | "setup"
  | "users"
  | "course"
  | "analytics"
  | "ai_tools";
export type PermissionAction = "view" | "add" | "edit" | "delete";

/** Build permission code e.g. "setup.view", "users.edit" */
export function permissionCode(
  area: PermissionArea,
  action: PermissionAction
): string {
  return `${area}.${action}`;
}

/** All permission codes for typing and validation (SRS matrix) */
export const PERMISSIONS = {
  setup: {
    view: "setup.view",
    add: "setup.add",
    edit: "setup.edit",
    delete: "setup.delete",
  },
  users: {
    view: "users.view",
    add: "users.add",
    edit: "users.edit",
    delete: "users.delete",
  },
  course: {
    view: "course.view",
    add: "course.add",
    edit: "course.edit",
    delete: "course.delete",
  },
  analytics: {
    view: "analytics.view",
    add: "analytics.add",
    edit: "analytics.edit",
    delete: "analytics.delete",
  },
  ai_tools: {
    view: "ai_tools.view",
    add: "ai_tools.add",
    edit: "ai_tools.edit",
    delete: "ai_tools.delete",
  },
} as const;

export type PermissionCode =
  (typeof PERMISSIONS)[keyof typeof PERMISSIONS][keyof (typeof PERMISSIONS)[keyof typeof PERMISSIONS]];

/** Flat list of all permission codes (for backend reference / validation) */
export const ALL_PERMISSION_CODES: string[] = Object.values(PERMISSIONS).flatMap(
  (area) => Object.values(area)
);
