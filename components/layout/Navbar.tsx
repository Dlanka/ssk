"use client";

import React from "react";
import { MenuButton } from "../ui";
import { useSidebarStore } from "@/stores/sidebar.store";

const Navbar = () => {
  const handleSidebarToggle = useSidebarStore((s) => s.toggle);

  return (
    <div className="px-6">
      <div className="md:hidden">
        <MenuButton onClick={handleSidebarToggle} />
      </div>
    </div>
  );
};

export default Navbar;
