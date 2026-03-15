import type { IconName } from "@/utils/icons";
import { PERMISSIONS, ROLES } from "./permissions";
import type { MenuVisibilityRule } from "@/utils/can-view";

export type MenuItemConfig = {
  icon: IconName;
  label: string;
  path: string;
  /** Optional: limit visibility by role and/or permission. */
  visibility?: MenuVisibilityRule;
};

/**
 * Main sidebar menu items. Visibility is filtered by user roles (IDs) and permissions in the Menu component.
 */
export const MENU_ITEMS: MenuItemConfig[] = [
  {
    icon: "layout-dashboard",
    label: "Dashboard",
    path: "/",
  },
  {
    icon: "book-open",
    label: "My Courses",
    path: "/courses",
    visibility: {
      roles: [
        ROLES.LEARNER,
        ROLES.INSTRUCTOR,
        ROLES.ORG_ADMIN,
        ROLES.SUPER_ADMIN,
      ],
      permission: PERMISSIONS.course.view,
    },
  },
  {
    icon: "plus-circle",
    label: "Create Course",
    path: "/courses/new",
    visibility: {
      roles: [ROLES.ORG_ADMIN, ROLES.SUPER_ADMIN],
      permission: PERMISSIONS.course.add,
    },
  },
  {
    icon: "users",
    label: "Students",
    path: "/students",
    visibility: {
      roles: [ROLES.INSTRUCTOR, ROLES.ORG_ADMIN, ROLES.SUPER_ADMIN],
      permission: PERMISSIONS.users.view,
    },
  },
  {
    icon: "notepad-text",
    label: "Exam & Results",
    path: "/exam",
    visibility: {
      roles: [ROLES.INSTRUCTOR, ROLES.ORG_ADMIN, ROLES.SUPER_ADMIN],
      permission: PERMISSIONS.course.view,
    },
  },
  {
    icon: "library-big",
    label: "Library",
    path: "/library",
    visibility: {
      roles: [
        ROLES.LEARNER,
        ROLES.INSTRUCTOR,
        ROLES.ORG_ADMIN,
        ROLES.SUPER_ADMIN,
      ],
      permission: PERMISSIONS.course.view,
    },
  },
  {
    icon: "user-star",
    label: "Admin",
    path: "/admin",
    visibility: {
      roles: [ROLES.ORG_ADMIN, ROLES.SUPER_ADMIN],
      permission: PERMISSIONS.setup.view,
    },
  },
];
