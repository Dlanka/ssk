"use client";

import Icon from "@/components/ui/Icon";
import type { IconName } from "@/utils/icons";
import { cn } from "tailwind-variants";
import { iconButton } from "./icon-button.tv";
import type { VariantProps } from "@/utils/tv";

type IconButtonVariants = VariantProps<typeof iconButton>;

interface IconButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children">,
    IconButtonVariants {
  name: IconName;
  /** Accessible label (aria-label) */
  label: string;
  /** When provided, shows visible text next to the icon (uses appearance "iconWithLabel") */
  labelText?: React.ReactNode;
  /** Icon size in pixels; typically 20 for sm, 24 for md */
  iconSize?: number;
}

const sizeToIconSize: Record<NonNullable<IconButtonVariants["size"]>, number> = {
  sm: 20,
  md: 24,
};

export function IconButton({
  name,
  label,
  labelText,
  size = "md",
  tone,
  appearance,
  iconSize,
  className,
  ...rest
}: IconButtonProps) {
  const withLabel = labelText != null && labelText !== "";
  const resolvedAppearance = appearance ?? (withLabel ? "iconWithLabel" : "icon");
  const resolvedIconSize = iconSize ?? sizeToIconSize[size];
  const slots = iconButton({
    appearance: resolvedAppearance,
    tone,
    size,
  });

  return (
    <button
      type="button"
      className={cn(slots.root(), className)}
      aria-label={label}
      {...rest}
    >
      <Icon name={name} size={resolvedIconSize} strokeWidth={1.5} />
      {withLabel && <span className={slots.label()}>{labelText}</span>}
    </button>
  );
}
