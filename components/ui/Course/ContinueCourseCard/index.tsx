"use client";

import React from "react";
import Image from "next/image";
import {
  continueCourseCard,
  ContinueCourseCardVariants,
} from "./continue-course-card.tv";
import { Button } from "@/components/ui";
import Icon from "../../Icon";

interface ContinueCourseCardProps extends ContinueCourseCardVariants {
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

  // Progress
  progressPercentage: number; // 0-100

  // Actions
  onResume?: () => void;

  // Styling
  className?: string;
}

const ContinueCourseCard = ({
  imageUrl,
  imageAlt = "Course thumbnail",
  level,
  title,
  description,
  lessonCount,
  duration,
  progressPercentage,
  status = "in-progress",
  onResume,
  className,
}: ContinueCourseCardProps) => {
  const slots = continueCourseCard({ status });

  // Clamp progress percentage between 0 and 100
  const clampedProgress = Math.min(Math.max(progressPercentage, 0), 100);

  return (
    <div className={slots.root({ className })}>
      {/* Top Section */}
      <div className={slots.topSection()}>
        {/* Image Container */}
        <div className={slots.imageContainer()}>
          <Image
            src={imageUrl}
            alt={imageAlt}
            width={112}
            height={112}
            className={slots.image()}
          />
        </div>

        {/* Info Container */}
        <div className={slots.infoContainer()}>
          {/* Level */}
          <span className={slots.level()}>{level}</span>

          {/* Title */}
          <h3 className={slots.title()}>{title}</h3>

          {/* Description */}
          <div
            className={slots.description()}
            dangerouslySetInnerHTML={{ __html: description }}
          ></div>

          {/* Metadata Row */}
          <div className={slots.metadataRow()}>
            <div className={slots.metadataItem()}>
              <Icon name="book-open" size="16" strokeWidth={2} />
              <span className="font-medium">{lessonCount} Lessons</span>
            </div>
            <div className={slots.metadataItem()}>
              <Icon name="clock" size="16" strokeWidth={2} />
              <span>{duration}</span>
            </div>
          </div>

          {/* Progress Section */}
          <div className={slots.progressContainer()}>
            <div className={slots.progressLabel()}>
              Progress
              <span className={slots.progressPercentage()}>
                {clampedProgress}%
              </span>
            </div>
            <div className={slots.progressBarContainer()}>
              <div className={slots.progressBar()}>
                <div
                  className={slots.progressBarFill()}
                  style={{ width: `${clampedProgress}%` }}
                  role="progressbar"
                  aria-valuenow={clampedProgress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`Course progress: ${clampedProgress}%`}
                />
              </div>
            </div>
          </div>

          {/* Status Badge */}
          <div className={slots.statusBadge()}>
            {status === "in-progress" && "In-Progress"}
            {status === "completed" && "Completed"}
            {status === "new" && "New"}
          </div>

          <div className={slots.resumeButtonContainer()}>
            <div className={slots.timeRemaining()}>17min Remaining</div>
            {/* Resume Button */}
            <Button
              shape="rounded"
              label="Resume"
              size="sm"
              variant="filled"
              tone="primary"
              onClick={onResume}
              className={slots.resumeButton()}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContinueCourseCard;
