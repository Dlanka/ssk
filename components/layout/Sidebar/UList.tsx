"use client";
import { useSidebarStore } from "@/stores/sidebar.store";
import React from "react";
import { cn } from "tailwind-variants";

type UlProps = {
  children: React.ReactNode;
};

const UList = ({ children }: UlProps) => {
  const isCollapsed = useSidebarStore((s) => s.isCollapsed);
  return (
    <ul
      className={cn(
        "grid w-full gap-px",
        !isCollapsed ? "justify-stretch" : "justify-center"
      )}
    >
      {children}
    </ul>
  );
};

export default UList;
