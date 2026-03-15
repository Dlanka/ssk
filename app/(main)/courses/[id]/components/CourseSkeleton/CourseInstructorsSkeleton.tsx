"use client";

import React from "react";
import { Skeleton, AvatarSkeleton } from "@/components/ui";
import { cn } from "tailwind-variants";

export interface CourseInstructorsSkeletonProps {
  className?: string;
}

/**
 * Skeleton for CourseInstructors: section title "Instructors", then list of
 * InstructorProfile (avatar, name, title, biography paragraphs).
 * Matches CourseInstructors + InstructorProfile layout.
 */
const CourseInstructorsSkeleton: React.FC<CourseInstructorsSkeletonProps> = ({
  className,
}) => {
  return (
    <section className={cn("w-full relative", className ?? "")}>
      <div className="flex items-center gap-3 md:gap-4 mb-6">
        <Skeleton variant="text" width="w-28" height="h-8" />
      </div>
      <div className="flex flex-col gap-10">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="flex gap-4 md:gap-6">
            <AvatarSkeleton size="xl" className="shrink-0" />
            <div className="flex-1 space-y-2">
              <Skeleton variant="text" width="w-32" height="h-5" />
              <Skeleton variant="text" width="w-24" height="h-4" />
              <div className="mt-2 space-y-1">
                <Skeleton variant="text" width="full" height="h-4" />
                <Skeleton variant="text" width="full" height="h-4" />
                <Skeleton variant="text" width="w-2/3" height="h-4" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CourseInstructorsSkeleton;
