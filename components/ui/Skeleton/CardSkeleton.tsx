"use client";

import React from "react";
import Skeleton from "./index";
import { cn } from "tailwind-variants";

export interface CardSkeletonProps {
  /**
   * Whether to show image section
   * @default true
   */
  showImage?: boolean;
  /**
   * Image aspect ratio
   * @default "16/9"
   */
  imageAspectRatio?: string;
  /**
   * Number of text lines in content section
   * @default 3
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
 * CardSkeleton Component
 *
 * Displays a generic card skeleton with image and content sections.
 * Useful for loading card-based layouts.
 *
 * @example
 * ```tsx
 * <CardSkeleton />
 * <CardSkeleton showImage={false} lines={2} />
 * ```
 */
const CardSkeleton: React.FC<CardSkeletonProps> = ({
  showImage = true,
  imageAspectRatio = "16/9",
  lines = 3,
  className,
  show = true,
}) => {
  if (!show) return null;

  return (
    <div
      className={cn(
        "bg-white rounded-xl border border-neutral-200 overflow-hidden p-4 flex flex-col gap-4",
        className
      )}
      role="status"
      aria-label="Loading card..."
    >
      {showImage && (
        <Skeleton
          variant="rounded"
          width="w-full"
          style={{ aspectRatio: imageAspectRatio }}
        />
      )}
      <div className="flex flex-col gap-2">
        <Skeleton variant="text" width="full" height="h-4" />
        {Array.from({ length: lines }).map((_, index) => (
          <Skeleton
            key={index}
            variant="text"
            width={index === lines - 1 ? "2/3" : "full"}
            height="h-3"
          />
        ))}
      </div>
    </div>
  );
};

export default CardSkeleton;
