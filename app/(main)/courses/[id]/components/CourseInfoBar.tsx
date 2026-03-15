"use client";

import React from "react";
import { Button } from "@/components/ui";
import { cn } from "tailwind-variants";
import { RatingBadge } from "@/components/ui/Reviews";

interface CourseInfoBarProps {
  rating?: number;
  reviewCount?: number;
  level?: string;
  award?: string;
  suitableArchetype?: string;
  onEnroll?: () => void;
  className?: string;
}

const CourseInfoBar: React.FC<CourseInfoBarProps> = ({
  rating = 4.0,
  reviewCount = 130,
  level = "Beginner",
  award = "Certification",
  suitableArchetype = "Futuristic",
  onEnroll,
  className,
}) => {
  return (
    <div
      className={cn(
        "w-full bg-white border border-neutral-variant-200 rounded-xl md:rounded-3xl",
        "flex flex-col sm:flex-row items-center",
        "px-6 py-5",
        className || ""
      )}
    >
      {/* Enroll Now Button */}
      <div className="w-full shrink-0 sm:w-[290px]">
        <Button
          label="Enroll Now"
          size="md"
          shape="rounded"
          variant="filled"
          tone="warning"
          onClick={onEnroll}
          className="w-full"
        />
      </div>

      {/* 32px gap between button and rating */}
      <div className="w-full sm:w-7 h-4 sm:h-0 shrink-0" />

      {/* Information Sections */}
      <div className="flex-1 w-full sm:w-auto flex flex-row items-center gap-6 overflow-x-auto justify-between">
        {/* Rating Display */}
        <div className=" flex items-center gap-2">
          {/* Rating Box */}
          <RatingBadge rating={rating} size="md" showStars={false} />
          {/* Rating Text - to the right of the box */}
          <div className="flex flex-col justify-center">
            <span className="text-sm text-neutral-variant-700 font-bold leading-relaxed">
              Rating
            </span>
            <span className="text-xs text-neutral-variant-700 font-medium whitespace-nowrap ">
              ({reviewCount} reviews)
            </span>
          </div>
        </div>

        {/* Level Section */}
        <div className="flex flex-col items-center shrink-0 px-4">
          <span className="text-xs text-neutral-variant-600">Level</span>
          <span className="text-base font-semibold text-primary-900 leading-6">
            {level}
          </span>
        </div>

        {/* Divider */}
        <div className="hidden sm:block w-px h-10 bg-neutral-variant-300 shrink-0" />

        {/* Award Section */}
        <div className="flex flex-col items-center shrink-0 px-4">
          <span className="text-xs text-neutral-variant-600 ">Award</span>
          <span className="text-base font-semibold text-primary-900 leading-6">
            {award}
          </span>
        </div>

        {/* Divider */}
        <div className="hidden sm:block w-px h-10 bg-neutral-variant-300 shrink-0" />

        {/* Suitable Archetype Section */}
        <div className="flex flex-col items-center shrink-0 px-4">
          <span className="text-xs text-neutral-variant-600 ">
            Suitable Archetype
          </span>
          <span className="text-base font-semibold text-primary-900 leading-6">
            {suitableArchetype || "N/A"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CourseInfoBar;
