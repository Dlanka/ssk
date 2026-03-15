"use client";

import { cn } from "tailwind-variants";

import { useSidebarStore } from "@/stores/sidebar.store";
import { Logo, MenuButton } from "@/components/ui";

const Header = () => {
  const isCollapsed = useSidebarStore((s) => s.isCollapsed);
  const toggle = useSidebarStore((s) => s.toggle);

  return (
    <div
      className={cn(
        "flex items-center w-full",
        isCollapsed ? "justify-between md:justify-center" : "justify-between"
      )}
    >
      <div className={cn(isCollapsed ? "md:hidden" : "")}>
        <Logo />
      </div>

      <MenuButton onClick={toggle} />
    </div>
  );
};

export default Header;
