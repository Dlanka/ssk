"use client";

import React from "react";
import { Skeleton, SurfaceCard } from "@/components/ui";

export interface ThingsToDoSkeletonProps {
  /**
   * Number of task items to show
   * @default 3
   */
  items?: number;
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
 * ThingsToDoSkeleton Component
 *
 * Displays a skeleton placeholder matching the ThingsToDo component structure.
 * Includes date labels and task items with title, description, time, and button.
 *
 * @example
 * ```tsx
 * <ThingsToDoSkeleton />
 * <ThingsToDoSkeleton items={5} />
 * ```
 */
const ThingsToDoSkeleton: React.FC<ThingsToDoSkeletonProps> = ({
  items = 3,
  className,
  show = true,
}) => {
  if (!show) return null;

  return (
    <SurfaceCard className={className}>
      <SurfaceCard.Header>
        <SurfaceCard.Title>
          <Skeleton variant="text" width="w-32" height="h-6" />
        </SurfaceCard.Title>
      </SurfaceCard.Header>

      <div className="flex flex-col gap-6">
        {Array.from({ length: items }).map((_, index) => (
          <div key={index} className="flex flex-col gap-2">
            {/* Date Label */}
            <Skeleton variant="text" width="w-28" height="h-4" />

            {/* Task Item */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 flex flex-col gap-2">
                {/* Title */}
                <Skeleton variant="text" width="w-3/4" height="h-5" />
                {/* Description */}
                <Skeleton variant="text" width="full" height="h-4" />
                <Skeleton variant="text" width="2/3" height="h-4" />
                {/* Time */}
                <Skeleton
                  variant="text"
                  width="w-32"
                  height="h-3"
                  className="mt-1"
                />
              </div>
              {/* Button */}
              <Skeleton
                variant="rounded"
                width="w-24"
                height="h-8"
                className="rounded-lg shrink-0"
              />
            </div>
          </div>
        ))}
      </div>
    </SurfaceCard>
  );
};

export default ThingsToDoSkeleton;
