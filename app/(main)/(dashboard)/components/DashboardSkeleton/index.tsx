"use client";

import React from "react";
import { Skeleton, SurfaceCard, CourseCardSkeleton } from "@/components/ui";
import { cn } from "tailwind-variants";
import ThingsToDoSkeleton from "./ThingsToDoSkeleton";

export interface DashboardSkeletonProps {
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
 * DashboardSkeleton Component
 *
 * Displays a skeleton placeholder matching the Dashboard page structure.
 * Includes banner, things to do, progress bar, energy level, status summary,
 * resume courses, and recommended courses sections.
 *
 * @example
 * ```tsx
 * <DashboardSkeleton />
 * ```
 */
const DashboardSkeleton: React.FC<DashboardSkeletonProps> = ({
  className,
  show = true,
}) => {
  if (!show) return null;

  return (
    <div className={cn("bg-neutral-variant-50 w-full min-h-screen", className)}>
      {/* Banner Skeleton */}
      <div className="relative w-full h-64 md:h-80 bg-linear-to-r from-primary-50 to-secondary-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center gap-6">
          {/* Left Section - Content */}
          <div className="flex-1 flex flex-col gap-4">
            <Skeleton variant="text" width="w-32" height="h-6" />
            <Skeleton variant="text" width="w-3/4" height="h-8" />
            <Skeleton variant="text" width="w-1/2" height="h-6" />
            <Skeleton variant="text" width="w-2/3" height="h-4" />
            <Skeleton
              variant="rounded"
              width="w-48"
              height="h-12"
              className="rounded-lg mt-2"
            />
          </div>
          {/* Right Section - Image */}
          <div className="hidden md:block w-64 h-64">
            <Skeleton variant="rounded" width="w-full" height="h-full" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 gap-6 flex flex-wrap">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-y-6 gap-x-0 lg:gap-x-6 lg:gap-y-6 w-full">
          {/* Left Column */}
          <div className="lg:col-span-3">
            <ThingsToDoSkeleton items={3} />
          </div>

          {/* Right Column */}
          <div className="space-y-6 col-span-2">
            {/* Progress Bar Skeleton */}
            <SurfaceCard>
              <SurfaceCard.Header>
                <Skeleton variant="text" width="w-32" height="h-6" />
                <Skeleton variant="text" width="w-12" height="h-6" />
              </SurfaceCard.Header>
              <div className="flex flex-col gap-4">
                <div className="flex gap-1">
                  {Array.from({ length: 40 }).map((_, index) => (
                    <Skeleton
                      key={index}
                      variant="rounded"
                      width="w-full"
                      height="h-2"
                      className="rounded-sm"
                    />
                  ))}
                </div>
                <Skeleton variant="text" width="w-48" height="h-4" />
              </div>
            </SurfaceCard>

            {/* Energy Level Skeleton */}
            <SurfaceCard>
              <SurfaceCard.Header>
                <Skeleton variant="text" width="w-40" height="h-6" />
                <Skeleton variant="text" width="w-28" height="h-6" />
              </SurfaceCard.Header>
              <div className="flex flex-col gap-4">
                <div className="relative w-full h-32 flex items-center justify-center">
                  <Skeleton
                    variant="rounded"
                    width="w-48"
                    height="h-24"
                    className="rounded-full"
                  />
                  <div className="absolute inset-0 flex items-center justify-center flex-col gap-1">
                    <Skeleton variant="text" width="w-16" height="h-6" />
                    <Skeleton variant="text" width="w-24" height="h-4" />
                  </div>
                </div>
                <Skeleton variant="text" width="w-40" height="h-4" />
              </div>
            </SurfaceCard>
          </div>
        </div>

        {/* Status Summary Skeleton */}
        <SurfaceCard className="w-full">
          <SurfaceCard.Header>
            <Skeleton variant="text" width="w-36" height="h-6" />
          </SurfaceCard.Header>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="flex flex-col items-center gap-2 p-4 bg-neutral-50 rounded-lg"
              >
                <Skeleton variant="circular" size="lg" />
                <Skeleton variant="text" width="w-24" height="h-4" />
                <Skeleton variant="text" width="w-12" height="h-6" />
              </div>
            ))}
          </div>
        </SurfaceCard>

        {/* Resume Course Skeleton */}
        <SurfaceCard className="w-full">
          <SurfaceCard.Header>
            <Skeleton variant="text" width="w-32" height="h-6" />
          </SurfaceCard.Header>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Array.from({ length: 2 }).map((_, index) => (
              <CourseCardSkeleton key={index} />
            ))}
          </div>
        </SurfaceCard>

        {/* Recommended Courses Skeleton */}
        <SurfaceCard className="w-full">
          <SurfaceCard.Header>
            <Skeleton variant="text" width="w-40" height="h-6" />
            <Skeleton
              variant="rounded"
              width="w-32"
              height="h-8"
              className="rounded-lg"
            />
          </SurfaceCard.Header>
          <div className="space-y-8">
            {Array.from({ length: 3 }).map((_, sectionIndex) => (
              <SurfaceCard variant="neutral" key={sectionIndex}>
                <SurfaceCard.Header>
                  <Skeleton variant="text" width="w-48" height="h-6" />
                  <Skeleton
                    variant="rounded"
                    width="w-24"
                    height="h-8"
                    className="rounded-lg"
                  />
                </SurfaceCard.Header>
                <div className="overflow-x-auto">
                  <div className="flex gap-4 min-w-max pb-2">
                    {Array.from({ length: 4 }).map((_, cardIndex) => (
                      <div key={cardIndex} className="w-56 shrink-0">
                        <CourseCardSkeleton />
                      </div>
                    ))}
                  </div>
                </div>
              </SurfaceCard>
            ))}
          </div>
        </SurfaceCard>
      </div>
    </div>
  );
};

export default DashboardSkeleton;
