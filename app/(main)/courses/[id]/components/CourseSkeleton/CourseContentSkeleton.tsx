"use client";

import React from "react";
import { Skeleton } from "@/components/ui";
import { cn } from "tailwind-variants";

export interface CourseContentSkeletonProps {
  className?: string;
}

/**
 * Skeleton for CourseContent: title "Course Content", subtitle (modules, lessons, total length),
 * then accordion container with module rows (header + optional expanded lessons).
 * Matches CourseContent + CourseContentAccordion/ModuleItem layout.
 */
const CourseContentSkeleton: React.FC<CourseContentSkeletonProps> = ({
  className,
}) => {
  return (
    <section className={cn("w-full relative", className ?? "")}>
      <div className="pb-4 md:pb-5">
        <Skeleton variant="text" width="w-40" height="h-8" />
        <div className="flex items-center gap-4 mt-2">
          <Skeleton variant="text" width="w-20" height="h-4" />
          <span className="block h-5 border-r border-neutral-200 w-px shrink-0" />
          <Skeleton variant="text" width="w-20" height="h-4" />
          <span className="block h-5 border-r border-neutral-200 w-px shrink-0" />
          <Skeleton variant="text" width="w-28" height="h-4" />
        </div>
      </div>
      <div className="border border-neutral-200 rounded-2xl px-4 py-2 max-h-[540px] overflow-hidden">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="py-3 border-b border-neutral-100 last:border-b-0"
          >
            <div className="flex items-center justify-between">
              <Skeleton variant="text" width="w-48" height="h-5" />
              <Skeleton variant="text" width="w-12" height="h-4" />
            </div>
            {i === 0 && (
              <div className="mt-2 pl-4 space-y-2">
                {Array.from({ length: 3 }).map((_, j) => (
                  <Skeleton
                    key={j}
                    variant="text"
                    width="w-full"
                    height="h-4"
                  />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default CourseContentSkeleton;
