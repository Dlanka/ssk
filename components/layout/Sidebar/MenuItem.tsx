"use client";

import Link, { LinkProps } from "next/link";
import { menuItem, MenuItemVariants } from "./styles/menu-item.tv";
import Icon from "@/components/ui/Icon";
import { IconName } from "@/utils/icons";
import { useSidebarStore } from "@/stores/sidebar.store";
import { usePathname } from "next/navigation";

type MenuItemProps = Omit<MenuItemVariants, "expanded"> &
  LinkProps & {
    label: string;
    iconName: IconName;
  };

const MenuItem = ({ href, iconName, label, ...otherProps }: MenuItemProps) => {
  const isCollapsed = useSidebarStore((s) => s.isCollapsed);

  const pathname = usePathname();

  const isActive = pathname === href;

  const { root, iconRoot, labelRoot } = menuItem({
    active: isActive,
    expanded: !isCollapsed,
  });

  return (
    <Link {...otherProps} href={href} className={root()} title={label}>
      {iconName ? (
        <span className={iconRoot()}>
          <Icon name={iconName} />
        </span>
      ) : null}

      <span className={labelRoot()}>
        <span className="truncate">{label}</span>
      </span>
    </Link>
  );
};

export default MenuItem;
