"use client";

import React from "react";
import Skeleton from "./index";
import { cn } from "tailwind-variants";

export interface ListItemSkeletonProps {
  /**
   * Whether to show avatar
   * @default true
   */
  showAvatar?: boolean;
  /**
   * Avatar size
   * @default "md"
   */
  avatarSize?: "sm" | "md" | "lg" | "xl";
  /**
   * Number of text lines
   * @default 2
   */
  lines?: number;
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
 * ListItemSkeleton Component
 *
 * Displays a skeleton placeholder for list items with avatar and text content.
 * Useful for loading lists of items like user lists, notifications, etc.
 *
 * @example
 * ```tsx
 * <ListItemSkeleton />
 * <ListItemSkeleton showAvatar={false} lines={3} />
 * ```
 */
const ListItemSkeleton: React.FC<ListItemSkeletonProps> = ({
  showAvatar = true,
  avatarSize = "md",
  lines = 2,
  className,
  show = true,
}) => {
  if (!show) return null;

  return (
    <div
      className={cn("flex items-start gap-3", className)}
      role="status"
      aria-label="Loading list item..."
    >
      {showAvatar && (
        <Skeleton variant="circular" size={avatarSize} className="shrink-0" />
      )}
      <div className="flex-1 flex flex-col gap-2">
        {Array.from({ length: lines }).map((_, index) => (
          <Skeleton
            key={index}
            variant="text"
            width={index === lines - 1 ? "2/3" : "full"}
            height="h-4"
          />
        ))}
      </div>
    </div>
  );
};

export default ListItemSkeleton;
