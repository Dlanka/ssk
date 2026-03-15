"use client";

import React from "react";
import { Skeleton } from "@/components/ui";
import { InnerPageHeader } from "@/components/layout";
import { cn } from "tailwind-variants";
import CourseBannerSkeleton from "./CourseBannerSkeleton";
import CourseInfoBarSkeleton from "./CourseInfoBarSkeleton";
import CourseOverviewSkeleton from "./CourseOverviewSkeleton";
import CourseContentSkeleton from "./CourseContentSkeleton";
import CourseInstructorsSkeleton from "./CourseInstructorsSkeleton";
import CourseRolesSkeleton from "./CourseRolesSkeleton";
import CourseRecommendationsSkeleton from "./CourseRecommendationsSkeleton";
import InfoSectionSkeleton from "./InfoSectionSkeleton";
import ReviewsSkeleton from "./ReviewsSkeleton";
import { Divider } from "@/components/ui";

export interface CourseSkeletonProps {
  className?: string;
  show?: boolean;
}

export {
  CourseBannerSkeleton,
  CourseInfoBarSkeleton,
  CourseOverviewSkeleton,
  CourseContentSkeleton,
  CourseInstructorsSkeleton,
  CourseRolesSkeleton,
  CourseRecommendationsSkeleton,
  InfoSectionSkeleton,
  ReviewsSkeleton,
};

/**
 * CourseSkeleton – skeleton loading state for the Course page.
 * Composes sub-skeletons that match CourseBanner, CourseInfoBar, CourseOverview,
 * CourseContent, CourseRoles, CourseInstructors, InfoSection (Assessment/Certifications),
 * CourseRecommendations, and Reviews.
 */
const CourseSkeleton: React.FC<CourseSkeletonProps> = ({
  className,
  show = true,
}) => {
  if (!show) return null;

  return (
    <InnerPageHeader
      title=""
      actions={
        <Skeleton
          variant="rounded"
          width="w-40"
          height="h-10"
          className="rounded-lg"
        />
      }
    >
      <div className={cn("relative bg-neutral-50", className)}>
        <CourseBannerSkeleton />

        <div className="max-w-7xl mx-auto px-4 md:px-6 z-10 relative">
          <div className="w-full -mt-12 z-1 relative">
            <CourseInfoBarSkeleton />
          </div>
        </div>

        <div className="relative pt-10 md:pt-12">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <CourseOverviewSkeleton />
          </div>
        </div>

        <div className="relative py-10 md:py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-7 gap-x-4 lg:gap-x-6">
              <div className="lg:col-span-4 xl:col-span-5 space-y-10">
                <CourseContentSkeleton />

                <div className="lg:hidden">
                  <CourseRolesSkeleton />
                  <div className="mt-9 mb-6">
                    <Divider spaceY="0" />
                  </div>
                </div>

                <div className="">
                  <Divider spaceY="40" />
                </div>

                <CourseInstructorsSkeleton />
                <div className="">
                  <Divider spaceY="40" />
                </div>

                <InfoSectionSkeleton itemCount={6} />
                <Divider spaceY="40" />

                <InfoSectionSkeleton itemCount={4} />
                <Divider spaceY="40" />

                <div className="lg:hidden">
                  <CourseRecommendationsSkeleton variant="horizontal" />
                </div>

                <ReviewsSkeleton />
              </div>

              <div className="hidden lg:block lg:col-span-3 xl:col-span-2">
                <div className="space-y-6 mt-1.5">
                  <CourseRolesSkeleton />
                  <div className="mt-9 mb-6">
                    <Divider spaceY="0" />
                  </div>
                  <CourseRecommendationsSkeleton variant="vertical" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </InnerPageHeader>
  );
};

export default CourseSkeleton;
