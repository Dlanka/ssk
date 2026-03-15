"use client";

/**
 * Toolbar Component
 *
 * A sticky top navigation toolbar that displays action buttons including
 * notifications and logout functionality. This component is typically used
 * in the main application layout to provide quick access to common actions.
 */

import Icon from "@/components/ui/Icon";
import { IconName } from "@/utils/icons";
import { useRouter } from "next/navigation";
import { MenuButton } from "@/components/ui";
import { useSidebarStore } from "@/stores/sidebar.store";

/**
 * Props for the IconButton component
 */
interface IconButtonProps {
  /** The name of the icon to display */
  icon: IconName;
  /** Optional click handler function */
  onClick?: () => void;
  /** Optional text label to display next to the icon */
  label?: string;
}

/**
 * IconButton Component
 *
 * A reusable button component that displays an icon with an optional label.
 * Provides hover effects and accessibility support.
 *
 * @param icon - The icon name to display
 * @param onClick - Optional click handler
 * @param label - Optional text label
 */
function IconButton({ icon, onClick, label }: IconButtonProps) {
  return (
    <button
      type="button"
      className="h-6 flex items-center justify-center text-2xl cursor-pointer hover:opacity-60 text-primary-950 gap-2"
      onClick={onClick}
      aria-label={icon}
    >
      <Icon name={icon} />
      {/* Conditionally render label if provided */}
      {label ? (
        <span className="hidden md:block text-sm font-medium">{label}</span>
      ) : null}
    </button>
  );
}

/**
 * Toolbar Component
 *
 * Main toolbar component that renders a sticky navigation bar at the top
 * of the page. Contains action buttons for notifications and user logout.
 */
const Toolbar = () => {
  const router = useRouter();

  const toggle = useSidebarStore((s) => s.toggle);

  const handleLogout = async () => {
    router.push("/logout");
  };

  return (
    <div className="w-full h-toolbar-h xl:h-toolbar-h-xl bg-white px-4 xl:px-6 flex items-center justify-between sticky top-0 z-50 left-0">
      {/* Left side spacer - reserved for future content */}
      <div>
        <div className="md:hidden flex items-center justify-center">
          <MenuButton onClick={toggle} />
        </div>
      </div>
      {/* Right side action buttons */}
      <div className="flex items-center gap-7">
        {/* Notifications bell icon */}
        <IconButton icon="bell" />
        {/* Logout button with label */}
        <IconButton icon="log-out" onClick={handleLogout} label="Signout" />
      </div>
    </div>
  );
};

export default Toolbar;
