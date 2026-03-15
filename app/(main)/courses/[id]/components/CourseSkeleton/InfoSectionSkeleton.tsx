"use client";

import React from "react";
import { Skeleton } from "@/components/ui";
import { cn } from "tailwind-variants";

export interface InfoSectionSkeletonProps {
  /** Number of item rows (e.g. 6 for Assessment, 4 for Certifications). */
  itemCount?: number;
  className?: string;
}

/**
 * Skeleton for InfoSection: section title + list of rows (icon, label, value).
 * Matches InfoSection layout: title, space-y-4, each row flex with icon+label and value.
 */
const InfoSectionSkeleton: React.FC<InfoSectionSkeletonProps> = ({
  itemCount = 6,
  className,
}) => {
  return (
    <section className={cn("w-full", className ?? "")}>
      <Skeleton
        variant="text"
        width="w-28"
        height="h-8"
        className="mb-4 md:mb-6"
      />
      <div className="space-y-4">
        {Array.from({ length: itemCount }).map((_, i) => (
          <div key={i} className="flex flex-row items-center gap-2 sm:gap-4">
            <Skeleton
              variant="rounded"
              width="w-6"
              height="h-6"
              className="shrink-0"
            />
            <Skeleton variant="text" width="w-40" height="h-4" />
            <Skeleton
              variant="text"
              width="w-24"
              height="h-4"
              className="ml-auto"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default InfoSectionSkeleton;
