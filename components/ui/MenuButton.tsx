"use client";

import Icon from "@/components/ui/Icon";
import React, { HTMLAttributes } from "react";

type MenuButtonProps = HTMLAttributes<HTMLButtonElement>;

const MenuButton = (props: MenuButtonProps) => {
  return (
    <button
      {...props}
      type="button"
      className="cursor-pointer text-black hover:opacity-60 "
    >
      <Icon name="menu" width={24} height={24} />
    </button>
  );
};

export default MenuButton;
