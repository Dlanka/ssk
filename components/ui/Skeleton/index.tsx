"use client";

import React from "react";
import { skeleton, SkeletonVariants } from "./skeleton.tv";
import { cn } from "tailwind-variants";

export interface SkeletonProps
  extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    "width" | "height" | "className" | "style"
  > {
  /**
   * Variant type
   */
  variant?: SkeletonVariants["variant"];
  /**
   * Size (for circular variant)
   */
  size?: SkeletonVariants["size"];
  /**
   * Animation type
   */
  animation?: SkeletonVariants["animation"];
  /**
   * Custom className for additional styling
   */
  className?: string;
  /**
   * Custom width (overrides width variant)
   * Can be a Tailwind class (e.g., "w-32"), variant value (e.g., "full", "1/2"), or number (pixels)
   */
  width?: string | number;
  /**
   * Custom height (overrides height variant)
   * Can be a Tailwind class (e.g., "h-6"), variant value (e.g., "4", "6"), or number (pixels)
   */
  height?: string | number;
  /**
   * Custom style object
   */
  style?: React.CSSProperties;
  /**
   * Whether to show the skeleton (useful for conditional rendering)
   * @default true
   */
  show?: boolean;
}

/**
 * Base Skeleton Component
 *
 * A reusable skeleton loading component with shimmer animation.
 * Supports various shapes, sizes, and animations.
 *
 * @example
 * ```tsx
 * <Skeleton variant="text" width="full" height="h-4" />
 * <Skeleton variant="circular" size="lg" />
 * <Skeleton variant="rounded" width="w-32" height="h-20" />
 * ```
 */
const Skeleton: React.FC<SkeletonProps> = ({
  variant,
  size,
  width,
  height,
  animation,
  className,
  show = true,
  ...props
}) => {
  if (!show) return null;

  const finalStyle: React.CSSProperties = { ...(props.style || {}) };
  const additionalClasses: string[] = [];

  // Handle width
  if (typeof width === "number") {
    finalStyle.width = `${width}px`;
  } else if (typeof width === "string") {
    if (width.startsWith("w-")) {
      // Tailwind class like "w-32", add to className
      additionalClasses.push(width);
    } else if (width.includes("/") || ["full", "auto"].includes(width)) {
      // Variant value like "1/2", "full", "auto"
      // Will be handled by variant system
    } else {
      // Custom CSS value
      finalStyle.width = width;
    }
  }

  // Handle height
  if (typeof height === "number") {
    finalStyle.height = `${height}px`;
  } else if (typeof height === "string") {
    if (height.startsWith("h-")) {
      // Tailwind class like "h-6", add to className
      additionalClasses.push(height);
    } else if (height.match(/^\d+$/)) {
      // Variant value like "4", "6", "8"
      // Will be handled by variant system
    } else {
      // Custom CSS value
      finalStyle.height = height;
    }
  }

  return (
    <div
      className={cn(
        skeleton({
          variant,
          size,
          width: typeof width === "string" && (width.includes("/") || ["full", "auto"].includes(width))
            ? (width as SkeletonVariants["width"])
            : undefined,
          height: typeof height === "string" && height.match(/^\d+$/)
            ? (height as SkeletonVariants["height"])
            : undefined,
          animation,
        }),
        additionalClasses.length > 0 ? additionalClasses.join(" ") : undefined,
        className
      )}
      style={Object.keys(finalStyle).length > 0 ? finalStyle : undefined}
      role="status"
      aria-label="Loading..."
      aria-live="polite"
      {...props}
    />
  );
};

export default Skeleton;
