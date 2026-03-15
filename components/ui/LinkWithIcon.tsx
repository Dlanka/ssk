"use client";

import React from "react";
import Icon from "@/components/ui/Icon";
import type { IconName } from "@/utils/icons";
import { cn } from "tailwind-variants";

export interface LinkWithIconProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Button label (e.g. "Preview") */
  label: string;
  /** Optional icon name (e.g. "eye") */
  icon?: IconName;
  /** Icon size in pixels */
  iconSize?: number;
  /** Optional class name for the root button */
  className?: string;
}

export function LinkWithIcon({
  label,
  icon,
  iconSize = 20,
  className,
  type = "button",
  ...rest
}: LinkWithIconProps) {
  return (
    <button
      type={type}
      className={cn(
        "flex items-center gap-2 text-sm text-primary-950 underline hover:opacity-60 cursor-pointer",
        className
      )}
      {...rest}
    >
      {label}
      {icon != null && (
        <Icon name={icon} size={iconSize} strokeWidth={2} aria-hidden />
      )}
    </button>
  );
}
