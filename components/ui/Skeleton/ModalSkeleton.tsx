"use client";

import React from "react";
import Skeleton from "./index";
import { cn } from "tailwind-variants";

export interface ModalSkeletonProps {
  /**
   * Number of content sections
   * @default 2
   */
  sections?: number;
  /**
   * Whether to show header
   * @default true
   */
  showHeader?: boolean;
  /**
   * Whether to show footer/actions
   * @default true
   */
  showFooter?: boolean;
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
 * ModalSkeleton Component
 *
 * Displays a skeleton placeholder for modal content.
 * Includes header, content sections, and optional footer with action buttons.
 *
 * @example
 * ```tsx
 * <ModalSkeleton />
 * <ModalSkeleton sections={3} showFooter={false} />
 * ```
 */
const ModalSkeleton: React.FC<ModalSkeletonProps> = ({
  sections = 2,
  showHeader = true,
  showFooter = true,
  className,
  show = true,
}) => {
  if (!show) return null;

  return (
    <div
      className={cn("flex flex-col gap-6 p-6", className)}
      role="status"
      aria-label="Loading modal content..."
    >
      {/* Header */}
      {showHeader && (
        <div className="flex flex-col gap-2">
          <Skeleton variant="text" width="w-48" height="h-6" />
          <Skeleton variant="text" width="w-64" height="h-4" />
        </div>
      )}

      {/* Content Sections */}
      <div className="flex flex-col gap-4">
        {Array.from({ length: sections }).map((_, index) => (
          <div key={index} className="flex flex-col gap-2">
            <Skeleton variant="text" width="w-32" height="h-4" />
            <Skeleton variant="text" width="full" height="h-4" />
            <Skeleton variant="text" width="2/3" height="h-4" />
          </div>
        ))}
      </div>

      {/* Footer Actions */}
      {showFooter && (
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-200">
          <Skeleton variant="rounded" width="w-20" height="h-10" className="rounded-lg" />
          <Skeleton variant="rounded" width="w-24" height="h-10" className="rounded-lg" />
        </div>
      )}
    </div>
  );
};

export default ModalSkeleton;
