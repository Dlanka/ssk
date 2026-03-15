"use client";

import React from "react";
import Skeleton from "./index";
import { recommendedCourseCard } from "../Course/RecommendedCourseCard/recommended-course-card.tv";

export interface CourseCardSkeletonProps {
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
 * CourseCardSkeleton Component
 *
 * Displays a skeleton placeholder matching the RecommendedCourseCard structure.
 * Includes image container, level, title, description, metadata rows, and status badge.
 *
 * @example
 * ```tsx
 * <CourseCardSkeleton />
 * ```
 */
const CourseCardSkeleton: React.FC<CourseCardSkeletonProps> = ({
  className,
  show = true,
}) => {
  if (!show) return null;

  const slots = recommendedCourseCard({ status: "assigned" });

  return (
    <div
      className={slots.root({ className })}
      role="status"
      aria-label="Loading course card..."
    >
      {/* Image Container Skeleton */}
      <div className={slots.imageContainer()}>
        <Skeleton
          variant="rounded"
          width="w-full"
          height="h-full"
          className="absolute inset-0"
        />
      </div>

      {/* Content Container Skeleton */}
      <div className={slots.contentContainer()}>
        {/* Level Skeleton */}
        <Skeleton variant="text" width="w-24" height="h-3" />

        {/* Title Skeleton */}
        <Skeleton variant="text" width="full" height="h-5" className="mt-1" />

        {/* Description Skeleton */}
        <div className="min-h-[42px] mt-1 flex flex-col gap-1.5">
          <Skeleton variant="text" width="full" height="h-3" />
          <Skeleton variant="text" width="2/3" height="h-3" />
        </div>

        {/* Metadata Row Skeleton */}
        <div className={slots.metadataRow()}>
          <Skeleton variant="text" width="w-20" height="h-3" />
          <Skeleton variant="text" width="w-16" height="h-3" />
        </div>
      </div>

      {/* Status Badge Skeleton */}
      <div className={slots.statusBadge()}>
        <Skeleton
          variant="rounded"
          width="w-full"
          height="h-6"
          className="rounded-full"
        />
      </div>
    </div>
  );
};

export default CourseCardSkeleton;
