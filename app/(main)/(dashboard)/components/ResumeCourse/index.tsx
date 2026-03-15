"use client";

import React from "react";
import { SurfaceCard, ContinueCourseCard } from "@/components/ui";
import { ResumeCourseProps } from "@/types/dashboard";
import { images } from "@/mocks/images";

const ResumeCourse: React.FC<ResumeCourseProps> = ({ courses, className }) => {
  if (!courses || courses.length === 0) {
    return null;
  }

  return (
    <div className={className}>
      <SurfaceCard>
        <SurfaceCard.Header>
          <SurfaceCard.Title>Resume Course</SurfaceCard.Title>
        </SurfaceCard.Header>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 ">
          {courses.map((course, index) => {
            // eslint-disable-next-line react-hooks/purity
            const progressPercentage = Math.floor(Math.random() * 100);

            const imageUrl = images[index % images.length];

            return (
              <ContinueCourseCard
                key={course.courseId}
                imageUrl={imageUrl}
                // imageUrl={course.imagePath || imgs[index]}
                imageAlt={""}
                level={course.instructionalLevel}
                title={course.courseTitle}
                description={course.courseSummary}
                lessonCount={course.lessonCount}
                duration={course.duration}
                progressPercentage={progressPercentage}
                status={"in-progress"}
                onResume={() => {}}
              />
            );
          })}
        </div>
      </SurfaceCard>
    </div>
  );
};

export default ResumeCourse;
