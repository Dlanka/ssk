"use client";

import React from "react";
import { ChipItem } from "@/components/ui";
import { cn } from "tailwind-variants";
import { Divider } from "@/components/ui";

interface CourseRolesProps {
  roles?: string[];
  className?: string;
}

const CourseRoles: React.FC<CourseRolesProps> = ({ roles = [], className }) => {
  if (!roles || roles.length === 0) {
    return null;
  }

  return (
    <section className={cn("w-full relative", className || "")}>
      {/* Card Container */}
      <div className="bg-white rounded-2xl border border-neutral-200 p-4 md:px-6 md:py-4">
        {/* Title */}
        <h2 className="text-xl md:text-2xl font-bold text-primary-900 mb-4 md:mb-5">
          Useful for roles like
        </h2>

        {/* Roles Chips */}
        <div className="flex flex-wrap gap-1.5">
          {roles.map((role, index) => (
            <ChipItem key={index} size="sm" variant="secondary">
              {role}
            </ChipItem>
          ))}
        </div>
      </div>

      <div className="mt-9 mb-6">
        <Divider spaceY="0" />
      </div>
    </section>
  );
};

export default CourseRoles;
