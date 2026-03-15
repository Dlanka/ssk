"use client";

import React from "react";
import { Skeleton } from "@/components/ui";
import { cn } from "tailwind-variants";

export interface CourseInfoBarSkeletonProps {
  className?: string;
}

/**
 * Skeleton for CourseInfoBar: Enroll button, rating, level, award, suitable archetype.
 * Matches layout: button (290px), gap, then row of rating + level + award + archetype with dividers.
 */
const CourseInfoBarSkeleton: React.FC<CourseInfoBarSkeletonProps> = ({
  className,
}) => {
  return (
    <div
      className={cn(
        "w-full bg-white border border-neutral-variant-200 rounded-xl md:rounded-3xl",
        "flex flex-col sm:flex-row items-center px-6 py-5",
        className ?? ""
      )}
    >
      <Skeleton
        variant="rounded"
        width="w-full"
        height="h-11"
        className="sm:w-[290px] rounded-lg shrink-0"
      />
      <div className="w-full sm:w-7 h-4 sm:h-0 shrink-0" />
      <div className="flex-1 w-full flex flex-row items-center gap-6 overflow-x-auto justify-between">
        <div className="flex items-center gap-2">
          <Skeleton variant="rounded" width="w-14" height="h-8" />
          <div className="flex flex-col gap-1">
            <Skeleton variant="text" width="w-12" height="h-4" />
            <Skeleton variant="text" width="w-16" height="h-3" />
          </div>
        </div>
        {[1, 2, 3].map((i) => (
          <React.Fragment key={i}>
            <div className="flex flex-col items-center shrink-0">
              <Skeleton variant="text" width="w-8" height="h-3" />
              <Skeleton variant="text" width="w-16" height="h-4" />
            </div>
            {i < 3 && (
              <div className="hidden sm:block w-px h-10 bg-neutral-200 shrink-0" />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default CourseInfoBarSkeleton;
