"use client";

import React from "react";
import { Skeleton, AvatarSkeleton } from "@/components/ui";
import { cn } from "tailwind-variants";

export interface CourseBannerSkeletonProps {
  className?: string;
}

/**
 * Skeleton for CourseBanner: title, instructors, description, metadata, Play Intro button.
 * Matches layout of CourseBanner (min-h, gradient overlay, left content, right button).
 */
const CourseBannerSkeleton: React.FC<CourseBannerSkeletonProps> = ({
  className,
}) => {
  return (
    <section
      className={cn(
        "relative w-full overflow-hidden min-h-[570px] md:min-h-[500px]",
        className ?? ""
      )}
    >
      {/* Background placeholder - right half */}
      <div className="absolute inset-y-0 right-0 z-0 w-3/5 h-full bg-neutral-200" />

      {/* Gradient overlay - matches actual banner */}
      <div
        className="absolute inset-0 z-10 w-full h-full pointer-events-none opacity-60"
        style={{
          background:
            "linear-gradient(127deg, #1E40AF 24.57%, rgba(8,145,178,0) 73.05%)",
        }}
      />

      <div className="relative z-30 max-w-7xl mx-auto px-4 py-12 md:px-6 md:py-16 lg:px-8 lg:py-20">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-8">
          {/* Left: title, instructors, description, metadata */}
          <div className="flex-1 max-w-[60%]">
            <Skeleton
              variant="text"
              width="w-3/4"
              height="h-10"
              className="mb-4 md:mb-6 bg-white/20"
            />
            <div className="flex items-center gap-4 mb-6">
              <Skeleton
                variant="text"
                width="w-8"
                height="h-4"
                className="bg-white/20"
              />
              <div className="flex items-center gap-4">
                <AvatarSkeleton size="lg" className="ring-2 ring-white/30" />
                <div className="space-y-1">
                  <Skeleton
                    variant="text"
                    width="w-24"
                    height="h-4"
                    className="bg-white/20"
                  />
                  <Skeleton
                    variant="text"
                    width="w-20"
                    height="h-3"
                    className="bg-white/20"
                  />
                </div>
              </div>
            </div>
            <div className="space-y-2 mb-6 md:mb-8 max-w-2xl">
              <Skeleton
                variant="text"
                width="full"
                height="h-4"
                className="bg-white/20"
              />
              <Skeleton
                variant="text"
                width="full"
                height="h-4"
                className="bg-white/20"
              />
              <Skeleton
                variant="text"
                width="w-2/3"
                height="h-4"
                className="bg-white/20"
              />
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton
                  key={i}
                  variant="text"
                  width="w-20"
                  height="h-4"
                  className="bg-white/20"
                />
              ))}
            </div>
          </div>
          <div className="mb-4 lg:mb-0 w-full max-w-[140px] lg:absolute lg:bottom-2/6 lg:right-1/8">
            <Skeleton
              variant="rounded"
              width="w-full"
              height="h-12"
              className="rounded-lg bg-white/20"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseBannerSkeleton;
