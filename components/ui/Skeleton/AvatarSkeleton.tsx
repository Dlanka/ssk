"use client";

import React from "react";
import Skeleton from "./index";

export interface AvatarSkeletonProps {
  /**
   * Size of the avatar skeleton
   * @default "md"
   */
  size?: "sm" | "md" | "lg" | "xl";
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
 * AvatarSkeleton Component
 *
 * Displays a circular skeleton placeholder for avatars.
 * Matches the Avatar component sizes.
 *
 * @example
 * ```tsx
 * <AvatarSkeleton size="md" />
 * <AvatarSkeleton size="lg" />
 * ```
 */
const AvatarSkeleton: React.FC<AvatarSkeletonProps> = ({
  size = "md",
  className,
  show = true,
}) => {
  if (!show) return null;

  return (
    <Skeleton
      variant="circular"
      size={size}
      className={className}
      show={show}
      role="status"
      aria-label="Loading avatar..."
    />
  );
};

export default AvatarSkeleton;
