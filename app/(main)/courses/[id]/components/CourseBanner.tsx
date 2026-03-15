"use client";

import React from "react";
import Image from "next/image";
import { Avatar, Button } from "@/components/ui";
import Icon from "@/components/ui/Icon";
import { cn } from "tailwind-variants";

interface Instructor {
  name: string;
  title: string;
  avatarSrc: string;
}

interface CourseMetadata {
  modules: number;
  duration: string;
  learners: number;
  language: string;
  dateRange: string;
  format: string;
}

interface CourseBannerProps {
  title: string;
  description: string;
  instructors: Instructor[];
  metadata: CourseMetadata;
  isAssigned?: boolean;
  onPlayIntro?: () => void;
  className?: string;
}

const CourseBanner: React.FC<CourseBannerProps> = ({
  title,
  description,
  instructors,
  metadata,
  isAssigned = false,
  onPlayIntro,
  className,
}) => {
  return (
    <section
      className={cn(
        "relative w-full overflow-hidden min-h-[570px] md:min-h-[500px] ",
        className || ""
      )}
    >
      {/* Layer 1: Background Image - Half Width (Right Side) */}
      <div className="absolute inset-y-0 right-0 z-0 w-3/5 h-full top-0 bottom-0">
        <Image
          src="/images/pages/course/banner/banner-right-img.png"
          alt="Course instructor in studio setting"
          fill
          className="object-cover"
          priority
          sizes="50vw"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />
      </div>

      {/* Layer 2: Gradient Overlay - Full Width with proper dark blue gradient */}
      <div
        className="absolute inset-0 z-10 w-full h-full pointer-events-none"
        style={{
          background:
            "linear-gradient(127deg, #1E40AF 24.57%, rgba(8,145,178,0) 73.05%)",
        }}
      />

      {/* Layer 3: Left Ring Image */}
      <div className="absolute top-8 left-0 z-20 hidden md:block md:opacity-100">
        <Image
          src="/images/banners/left-half-ring.png"
          alt="Decorative abstract half ring pattern"
          width={96}
          height={300}
          priority={false}
        />
      </div>

      {/* Layer 4: Main Content Container */}
      <div className="relative z-30 max-w-7xl mx-auto px-4 py-12 md:px-6 md:py-16 lg:px-8 lg:py-20">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-8">
          {/* Left Section - Content Details */}
          <div className="flex-1 text-white">
            {/* Course Title */}
            <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4 md:mb-6 md:max-w-[60%]">
              {title}
            </h1>

            {/* Instructors */}
            {instructors.length > 0 && (
              <div className="flex items-center flex-wrap mb-6">
                <span className="text-sm md:text-base">By</span>
                <div className="flex items-center gap-4 ml-4">
                  {instructors.map((instructor, index) => (
                    <React.Fragment key={index}>
                      <div className="flex items-center gap-4">
                        <Avatar
                          src={instructor.avatarSrc}
                          size="32"
                          rounded="full"
                        />
                        <div>
                          <p className="font-semibold text-sm">
                            {instructor.name}
                          </p>
                          <p className="text-xs">{instructor.title}</p>
                        </div>
                      </div>
                      {index < instructors.length - 1 && (
                        <div className="h-6 w-px bg-white" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            )}

            {/* Course Description */}
            <div
              className="text-base md:text-lg mb-6 md:mb-8 max-w-2xl line-clamp-3"
              dangerouslySetInnerHTML={{ __html: description }}
            ></div>

            {/* Course Metadata/Stats */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm md:text-base ">
              <div className="flex items-center gap-2">
                <Icon name="book-open" size={24} />
                <span>{metadata.modules} Modules</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="clock" size={24} />
                <span>{metadata.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="users" size={24} />
                <span>{metadata.learners} Learners</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="languages" size={24} />
                <span>{metadata.language}</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="calendar-days" size={24} />
                <span>{metadata.dateRange}</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="download" size={24} />
                <span>{metadata.format}</span>
              </div>
            </div>
          </div>

          {/* Right Section - Play Intro Button (Desktop) */}
          <div className="mb-4 lg:mb-0 w-full max-w-[140px] lg:absolute lg:bottom-2/6 lg:right-1/8">
            <Button
              label="Play Intro"
              leadingIcon="play"
              size="lg"
              tone="info"
              shape="rounded"
              variant="filled"
              onClick={onPlayIntro}
              className="w-full"
            />
          </div>
        </div>

        {/* Layer 5: Assigned Label */}
        {isAssigned && (
          <div className="absolute top-4 right-4 md:top-20 z-10 bg-white text-primary-900 px-2 py-1 rounded text-base font-bold flex items-center gap-2">
            <span>Assigned</span>
            <Icon name="circle-check" size={20} />
          </div>
        )}
      </div>
    </section>
  );
};

export default CourseBanner;
