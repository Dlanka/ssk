"use client";

import React from "react";
import Image from "next/image";
import {
  recommendedCourseCard,
  RecommendedCourseCardVariants,
} from "./recommended-course-card.tv";
import Icon from "../../Icon";

interface RecommendedCourseCardProps extends RecommendedCourseCardVariants {
  // Image
  imageUrl: string;
  imageAlt?: string;

  // Course Info
  level: string; // e.g., "Beginner Level"
  title: string; // e.g., "AI Fundamentals"
  description: string;

  // Metadata
  lessonCount: number;
  duration: string; // e.g., "1h 54m"

  // Status
  status: "assigned" | "enrolled" | "completed" | "in-progress";

  // Actions
  onClick?: () => void;

  // Styling
  className?: string;
}

const RecommendedCourseCard = ({
  imageUrl,
  imageAlt = "Course thumbnail",
  level,
  title,
  description,
  lessonCount,
  duration,
  status,
  onClick,
  className,
}: RecommendedCourseCardProps) => {
  const slots = recommendedCourseCard({ status });

  const handleClick = () => {
    onClick?.();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick?.();
    }
  };

  return (
    <div
      className={slots.root({ className })}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`${title} course card`}
    >
      {/* Image Container */}
      <div className={slots.imageContainer()}>
        <Image
          src={imageUrl}
          alt={imageAlt}
          fill
          className={slots.image()}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      {/* Content Container */}
      <div className={slots.contentContainer()}>
        {/* Level */}
        <span className={slots.level()}>{level}</span>

        {/* Title */}
        <h3 className={slots.title()}>{title}</h3>

        {/* Description */}
        <div className="min-h-[40px]">
          <div
            className={slots.description()}
            dangerouslySetInnerHTML={{ __html: description }}
          />
        </div>

        {/* Metadata Row */}
        <div className={slots.metadataRow()}>
          <div className={slots.metadataItem()}>
            <Icon name="book-open" size="16" strokeWidth={2} />
            <span>{lessonCount} Lessons</span>
          </div>
          <div className={slots.metadataItem()}>
            <Icon name="clock" size="16" strokeWidth={2} />
            <span>{duration}</span>
          </div>
        </div>
      </div>

      {/* Status Badge */}
      {/* <div className={slots.statusBadge()}>
        <div className={slots.statusBadgeInner()}>
          {status === "assigned" && "Assigned"}
          {status === "enrolled" && "Enrolled"}
          {status === "completed" && "Completed"}
          {status === "in-progress" && "In-Progress"}
        </div>
      </div> */}
    </div>
  );
};

export default RecommendedCourseCard;
