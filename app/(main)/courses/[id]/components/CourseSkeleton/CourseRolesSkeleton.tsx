"use client";

import React from "react";
import { Skeleton } from "@/components/ui";
import { cn } from "tailwind-variants";

export interface CourseRolesSkeletonProps {
  className?: string;
}

/**
 * Skeleton for CourseRoles: card with title "Useful for roles like", chip list.
 * Matches CourseRoles: bg-white rounded-2xl border p-4 md:px-6 md:py-4.
 */
const CourseRolesSkeleton: React.FC<CourseRolesSkeletonProps> = ({
  className,
}) => {
  return (
    <section className={cn("w-full relative", className ?? "")}>
      <div className="bg-white rounded-2xl border border-neutral-200 p-4 md:px-6 md:py-4">
        <Skeleton
          variant="text"
          width="w-44"
          height="h-8"
          className="mb-4 md:mb-5"
        />
        <div className="flex flex-wrap gap-1.5">
          {Array.from({ length: 5 }).map((_, i) => (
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
    </section>
  );
};

export default CourseRolesSkeleton;
