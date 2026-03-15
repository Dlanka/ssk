"use client";

import React from "react";
import { Skeleton, CourseCardSkeleton } from "@/components/ui";
import { cn } from "tailwind-variants";

export interface CourseRecommendationsSkeletonProps {
  /** Horizontal scroll on mobile: use fixed width cards. Desktop: full width list. */
  variant?: "horizontal" | "vertical";
  className?: string;
}

/**
 * Skeleton for CourseRecommendations: title "Recommendations", card container
 * with course cards and "View more" button. Matches CourseRecommendations layout.
 */
const CourseRecommendationsSkeleton: React.FC<
  CourseRecommendationsSkeletonProps
> = ({ variant = "horizontal", className }) => {
  return (
    <section className={cn("w-full relative", className ?? "")}>
      <div className="pb-4 md:pb-5">
        <Skeleton variant="text" width="w-36" height="h-8" />
      </div>
      <div className="bg-white rounded-2xl border border-neutral-200 p-4 md:p-6 overflow-hidden">
        {variant === "horizontal" ? (
          <div className="flex gap-4 overflow-x-auto pb-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="w-[270px] shrink-0">
                <CourseCardSkeleton />
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <CourseCardSkeleton key={i} />
            ))}
          </div>
        )}
        <Skeleton
          variant="rounded"
          width="w-28"
          height="h-10"
          className="rounded-lg mt-4"
        />
      </div>
    </section>
  );
};

export default CourseRecommendationsSkeleton;
