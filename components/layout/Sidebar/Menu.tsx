"use client";

import MenuItem from "./MenuItem";
import UList from "./UList";
import { MENU_ITEMS } from "@/config/menu";
import { useAuthStore } from "@/stores/auth.store";
import { canViewMenuItem } from "@/utils/can-view";

const Menu = () => {
  const user = useAuthStore((s) => s.user);
  const visibleItems = MENU_ITEMS.filter((item) =>
    canViewMenuItem(user, item.visibility ?? {})
  );

  return (
    <UList>
      {visibleItems.map((item, i) => (
        <li key={i} className="overflow-hidden">
          <MenuItem href={item.path} iconName={item.icon} label={item.label} />
        </li>
      ))}
    </UList>
  );
};

export default Menu;
