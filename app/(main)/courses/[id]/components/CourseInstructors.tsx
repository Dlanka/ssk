"use client";

import React from "react";
import InstructorProfile from "./InstructorProfile";
import { cn } from "tailwind-variants";
import { Divider } from "@/components/ui";

interface SocialLinks {
  facebook?: string;
  instagram?: string;
  linkedin?: string;
}

interface Instructor {
  name: string;
  title: string;
  avatarSrc: string;
  biography: string | string[];
  socialLinks?: SocialLinks;
}

interface CourseInstructorsProps {
  instructors: Instructor[];
  className?: string;
}

const CourseInstructors: React.FC<CourseInstructorsProps> = ({
  instructors,
  className,
}) => {
  if (!instructors || instructors.length === 0) {
    return null;
  }

  return (
    <section className={cn("w-full relative", className || "")}>
      <div className="relative z-10">
        {/* Section Title */}
        <div className="flex items-center gap-3 md:gap-4 mb-6 ">
          <h2 className="text-xl md:text-2xl font-bold text-primary-900">
            Instructors
          </h2>
        </div>

        {/* Instructors List */}
        <div className="flex flex-col gap-10">
          {instructors.map((instructor, index) => (
            <InstructorProfile
              key={index}
              name={instructor.name}
              title={instructor.title}
              avatarSrc={instructor.avatarSrc}
              biography={instructor.biography}
              socialLinks={instructor.socialLinks}
            />
          ))}
        </div>
      </div>

      <div className="">
        <Divider spaceY="40" />
      </div>
    </section>
  );
};

export default CourseInstructors;
