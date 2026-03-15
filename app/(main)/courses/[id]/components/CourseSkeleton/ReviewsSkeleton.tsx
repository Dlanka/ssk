"use client";

import React from "react";
import { Skeleton, AvatarSkeleton, SurfaceCard } from "@/components/ui";
import { cn } from "tailwind-variants";

export interface ReviewsSkeletonProps {
  className?: string;
}

/**
 * Skeleton for Reviews section: title "Reviews", learner reviews header (title + rating badge),
 * rating distribution bars, add review area, list of review cards.
 * Matches Reviews + LearnerReviews + ReviewItemsList layout.
 */
const ReviewsSkeleton: React.FC<ReviewsSkeletonProps> = ({ className }) => {
  return (
    <section className={cn("w-full", className ?? "")}>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <Skeleton variant="text" width="w-24" height="h-8" />
        <div className="flex items-center gap-2">
          <Skeleton variant="rounded" width="w-24" height="h-8" />
          <Skeleton variant="text" width="w-20" height="h-4" />
        </div>
      </div>
      {/* Learner reviews card: header + distribution */}
      <div className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <Skeleton variant="text" width="w-36" height="h-6" />
          <Skeleton variant="rounded" width="w-20" height="h-8" />
        </div>
        <div className="space-y-2">
          {[5, 4, 3, 2, 1].map((_) => (
            <div key={_} className="flex items-center gap-2">
              <Skeleton variant="text" width="w-8" height="h-4" />
              <Skeleton variant="rounded" width="w-full" height="h-3" />
              <Skeleton variant="text" width="w-10" height="h-4" />
            </div>
          ))}
        </div>
      </div>
      {/* Add review placeholder */}
      <div className="mb-6">
        <Skeleton
          variant="rounded"
          width="w-full"
          height="h-24"
          className="rounded-xl"
        />
      </div>
      {/* Review list */}
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <SurfaceCard key={i} variant="neutral">
            <div className="flex gap-4">
              <AvatarSkeleton size="md" />
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  <Skeleton variant="text" width="w-24" height="h-4" />
                  <Skeleton variant="text" width="w-16" height="h-4" />
                </div>
                <Skeleton variant="text" width="full" height="h-4" />
                <Skeleton variant="text" width="full" height="h-4" />
                <Skeleton variant="text" width="w-2/3" height="h-4" />
              </div>
            </div>
          </SurfaceCard>
        ))}
      </div>
    </section>
  );
};

export default ReviewsSkeleton;
