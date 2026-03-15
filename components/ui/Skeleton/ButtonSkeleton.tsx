"use client";

import React from "react";
import Skeleton from "./index";
import { cn } from "tailwind-variants";

export interface ButtonSkeletonProps {
  /**
   * Size of the button skeleton
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Width of the button skeleton
   * @default "w-24"
   */
  width?: string | number;
  /**
   * Custom className
   */
  className?: string;
  /**
   * Whether to show the skeleton
   * @default true
   */
  show?: boolean;
}

/**
 * ButtonSkeleton Component
 *
 * Displays a skeleton placeholder for buttons.
 * Supports different sizes matching the Button component.
 *
 * @example
 * ```tsx
 * <ButtonSkeleton size="md" />
 * <ButtonSkeleton size="lg" width="w-32" />
 * ```
 */
const ButtonSkeleton: React.FC<ButtonSkeletonProps> = ({
  size = "md",
  width = "w-24",
  className,
  show = true,
}) => {
  if (!show) return null;

  const heightMap = {
    sm: "h-8",
    md: "h-10",
    lg: "h-12",
  };

  return (
    <Skeleton
      variant="rounded"
      height={heightMap[size]}
      width={width}
      className={cn("rounded-lg", className)}
      show={show}
      role="status"
      aria-label="Loading button..."
    />
  );
};

export default ButtonSkeleton;
