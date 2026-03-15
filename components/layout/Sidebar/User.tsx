"use client";

import { Avatar } from "@/components/ui";
import { useSidebarStore } from "@/stores/sidebar.store";
import React from "react";
import { cn } from "tailwind-variants";

interface UserProps {
  src: string;
  name?: string;
  caption?: string;
}

const User = ({ src, name, caption }: UserProps) => {
  const isCollapsed = useSidebarStore((s) => s.isCollapsed);

  return (
    <div className={cn("flex w-full ", isCollapsed ? "justify-center" : "")}>
      <Avatar src={src} />

      {/* User details */}
      <div
        className={cn(
          "flex flex-col transition-smooth",
          isCollapsed ? "md:w-0 md:opacity-0" : "pl-4 md:w-full"
        )}
      >
        <div className="text-sm font-medium uppercase max-w-full leading-4 min-w-0">
          <span className="truncate block">{caption}</span>
        </div>
        <div className="text-body font-medium max-w-full min-w-0">
          <span className="truncate block">{name}</span>
        </div>
      </div>
    </div>
  );
};

export default User;
