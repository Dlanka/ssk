"use client";

import React from "react";
import { RecommendedCourseCard, Button, SurfaceCard } from "@/components/ui";
import { RecommendedCoursesProps } from "@/types/dashboard";
import { images } from "@/mocks/images";

const RecommendedCourses: React.FC<RecommendedCoursesProps> = ({
  sections,
  onViewAllCourses,
}) => {
  if (!sections || sections.length === 0) {
    return null;
  }

  return (
    <SurfaceCard>
      <SurfaceCard.Header>
        <SurfaceCard.Title>Recommendations</SurfaceCard.Title>
        {onViewAllCourses && (
          <Button
            label="View all courses"
            size="sm"
            variant="outlined"
            tone="secondary"
            shape="rounded"
            onClick={onViewAllCourses}
          />
        )}
      </SurfaceCard.Header>

      {/* Recommendation Sections */}
      <div className="space-y-8">
        {sections.map((section, index) => {
          if (section.courses.length === 0) {
            return null;
          }

          return (
            <SurfaceCard variant="neutral" key={index}>
              {/* Section Header */}
              <SurfaceCard.Header>
                <SurfaceCard.Title>{section.title}</SurfaceCard.Title>
              </SurfaceCard.Header>

              {/* Horizontal Scrollable Container */}
              <div className="relative overflow-hidden">
                <div className="overflow-x-auto ">
                  <div className="flex gap-4 min-w-max pb-2">
                    {section.courses.map((course, index) => {
                      const imageUrl = images[index % images.length];
                      return (
                        <div
                          key={course.courseId}
                          className="w-[270px] shrink-0"
                        >
                          <RecommendedCourseCard
                            imageUrl={imageUrl}
                            // imageUrl={course.imagePath}
                            imageAlt={""}
                            level={course.instructionalLevel}
                            title={course.courseTitle}
                            description={course.courseSummary}
                            lessonCount={course.lessonCount}
                            duration={course.duration}
                            status={"enrolled"}
                            onClick={course.onClick}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
                {section.showViewMore !== false && section.onViewMore && (
                  <div className=" view-more-wrapper-right">
                    <Button
                      label="View more"
                      size="sm"
                      variant="outlined"
                      tone="secondary"
                      shape="rounded"
                      onClick={section.onViewMore}
                    />
                  </div>
                )}
              </div>
            </SurfaceCard>
          );
        })}
      </div>
    </SurfaceCard>
  );
};

export default RecommendedCourses;
