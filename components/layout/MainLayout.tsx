"use client";

import React from "react";
import { cn } from "tailwind-variants";

import Sidebar from "./Sidebar";
import { useSidebarStore } from "@/stores/sidebar.store";
import Toolbar from "./Toolbar";

interface MainLayoutProps {
  children: React.ReactNode;
}

function MainLayout({ children }: MainLayoutProps) {
  const isExpanded = useSidebarStore((s) => !s.isCollapsed);

  return (
    <div
      className={cn(
        "flex h-screen overflow-hidden ml-0 transition-all duration-300 ease-in-out",
        isExpanded ? "md:ml-sidebar-expanded" : "md:ml-sidebar-collapse"
      )}
    >
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* <Navbar /> */}
        <main className="flex-1 overflow-y-auto">
          <Toolbar />
          {children}
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
