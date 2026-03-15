"use client";
import { cn } from "tailwind-variants";
import { useRouter } from "next/navigation";

import { Divider } from "@/components/ui";
import Menu from "./Menu";
import User from "./User";
import StaticMenu from "./StaticMenu";
import { sidebar } from "./styles/sidebar.tv";
import Header from "./Header";
import { useSidebarStore } from "@/stores/sidebar.store";
import { useAuthStore } from "@/stores/auth.store";

const Sidebar = () => {
  const isCollapsed = useSidebarStore((s) => s.isCollapsed);
  const user = useAuthStore((s) => s.user);
  const state = isCollapsed ? "collapse" : "expanded";

  const menuWrapperClz = cn("w-full", !isCollapsed ? "px-5 " : "");

  return (
    <aside
      className={cn(
        "h-full flex fixed left-0 top-0 md:translate-x-0 duration-300 ease-in-out z-60",
        isCollapsed ? "-translate-x-full" : "translate-x-0"
      )}
    >
      <div className={sidebar({ state })}>
        {/* Header */}
        <div className="flex flex-col gap-12 px-5">
          <Header />

          <User
            src="https://www.shutterstock.com/image-vector/face-happy-girl-avatar-laughing-260nw-1459862774.jpg"
            // caption="Product Designer"
            name={user?.fullname || ""}
          />
        </div>

        {/* Divider */}
        <Divider />

        <div className="w-full flex flex-col pt-2 overflow-y-auto">
          {/* Dynamic menu */}
          <div className={menuWrapperClz}>
            <Menu />
          </div>

          {/* Divider */}
          <Divider spaceY="24" />

          {/* Static Menu */}
          <div className={menuWrapperClz}>
            <StaticMenu />
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
