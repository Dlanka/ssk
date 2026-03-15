"use client";

import React from "react";
import { RecommendedCourseCard, Button, Divider } from "@/components/ui";
import { cn } from "tailwind-variants";

interface RecommendedCourse {
  id: string;
  imageUrl: string;
  imageAlt?: string;
  level: string;
  title: string;
  description: string;
  lessonCount: number;
  duration: string;
  status: "assigned" | "enrolled" | "completed" | "in-progress";
  onClick?: () => void;
}

interface CourseRecommendationsProps {
  courses?: RecommendedCourse[];
  onViewMore?: () => void;
  className?: string;
}

const CourseRecommendations: React.FC<CourseRecommendationsProps> = ({
  courses = [],
  onViewMore,
  className,
}) => {
  if (!courses || courses.length === 0) {
    return null;
  }

  return (
    <section className={cn("w-full relative", className || "")}>
      {/* Title - Outside the border box */}
      <div className="pb-4 md:pb-5">
        <h2 className="text-xl md:text-2xl font-bold text-primary-900">
          Recommendations
        </h2>
      </div>

      {/* Card Container */}
      <div className="bg-white rounded-2xl border border-neutral-200 p-4 md:p-6 relative overflow-hidden lg:overflow-auto">
        {/* Course Cards List */}
        <div className="lg:space-y-4 flex gap-4 lg:block overflow-x-auto lg:overflow-hidden">
          {courses.map((course) => (
            <div key={course.id} className="w-[270px] lg:w-full shrink-0">
              <RecommendedCourseCard
                key={course.id}
                imageUrl={course.imageUrl}
                imageAlt={course.imageAlt}
                level={course.level}
                title={course.title}
                description={course.description}
                lessonCount={course.lessonCount}
                duration={course.duration}
                status={course.status}
                onClick={course.onClick}
              />
            </div>
          ))}
        </div>

        {/* View More Button */}
        {onViewMore && (
          <>
            <div className="hidden lg:flex view-more-wrapper">
              <Button
                label="View more"
                size="md"
                variant="outlined"
                tone="secondary"
                shape="rounded"
                onClick={onViewMore}
              />
            </div>
            <div className="view-more-wrapper-right lg:hidden">
              <Button
                label="View more"
                size="md"
                variant="outlined"
                tone="secondary"
                shape="rounded"
                onClick={onViewMore}
              />
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default CourseRecommendations;
