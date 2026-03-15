"use client";

import React from "react";
import { Skeleton } from "@/components/ui";
import { cn } from "tailwind-variants";

export interface CourseOverviewSkeletonProps {
  className?: string;
}

/**
 * Skeleton for CourseOverview: What You'll Learn (icon + title + bullet list),
 * Skills you'll gain (title + chips), By the end... (icon + title + check list).
 * Matches grid: lg:cols-3, first two cols = learn, third = skills; then full-width outcomes.
 */
const CourseOverviewSkeleton: React.FC<CourseOverviewSkeletonProps> = ({
  className,
}) => {
  return (
    <section className={cn("w-full relative pb-10 md:pb-12", className ?? "")}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 mb-10 md:mb-12">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3 md:gap-4 mb-4">
            <Skeleton variant="rounded" width="w-10" height="h-10" />
            <Skeleton variant="text" width="w-48" height="h-8" />
          </div>
          <ul className="grid md:grid-cols-2 gap-x-4 gap-y-2 md:gap-x-10 md:gap-y-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <li key={i} className="flex items-start gap-3">
                <Skeleton
                  variant="circular"
                  size="sm"
                  className="shrink-0 mt-1"
                />
                <Skeleton variant="text" width="full" height="h-4" />
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-1">
          <Skeleton variant="text" width="w-40" height="h-8" className="mb-4" />
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton
                key={i}
                variant="rounded"
                width="w-20"
                height="h-8"
                className="rounded-full"
              />
            ))}
          </div>
        </div>
      </div>
      <div className="relative">
        <div className="flex items-center gap-4 mb-6">
          <Skeleton variant="rounded" width="w-10" height="h-10" />
          <Skeleton variant="text" width="w-72" height="h-8" />
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-x-6 md:gap-y-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <li key={i} className="flex items-start gap-3">
              <Skeleton
                variant="circular"
                size="sm"
                className="shrink-0 mt-1"
              />
              <Skeleton variant="text" width="full" height="h-4" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default CourseOverviewSkeleton;
