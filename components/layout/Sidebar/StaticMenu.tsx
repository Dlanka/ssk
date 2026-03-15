"use client";

import { IconName } from "@/utils/icons";
import MenuItem from "./MenuItem";
import UList from "./UList";

type MenuItem = {
  icon: IconName;
  label: string;
};

const menuItems: MenuItem[] = [
  { icon: "bell", label: "Notification" },
  { icon: "settings", label: "Settings" },
  { icon: "life-buoy", label: "Support" },
];

const StaticMenu = () => {
  return (
    <UList>
      {menuItems?.map((d: MenuItem, i: number) => {
        return (
          <li key={i} className="overflow-hidden">
            <MenuItem href={"#"} iconName={d.icon} label={d.label} />
          </li>
        );
      })}
    </UList>
  );
};

export default StaticMenu;
