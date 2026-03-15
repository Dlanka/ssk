"use client";

import { cn } from "tailwind-variants";
import { badge } from "./badge.tv";
import type { VariantProps } from "@/utils/tv";

type BadgeVariants = VariantProps<typeof badge>;

interface BadgeProps
  extends BadgeVariants,
    React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
}

export function Badge({ children, tone, className, ...rest }: BadgeProps) {
  return (
    <span
      className={cn(badge({ tone, className }))}
      {...rest}
    >
      {children}
    </span>
  );
}
