"use client";

import React from "react";
import { progressbar, ProgressBarVariants } from "./progressbar.tv";
import { ProgressBarProps } from "@/types/dashboard";
import { cn } from "tailwind-variants";
import { SurfaceCard } from "@/components/ui";

interface ProgressBarComponentProps
  extends ProgressBarProps,
    ProgressBarVariants {}

const ProgressBar: React.FC<ProgressBarComponentProps> = ({
  title = "Your Progress",
  currentProgress,
  totalProgress = 34,
  label = "Courses",
}) => {
  const {
    badge,
    progressContainer,
    segment,
    segmentActive,
    segmentInactive,
    footer,
  } = progressbar();

  const totalBars = 40;

  // Calculate percentage
  const percentage = Math.round((currentProgress / totalProgress) * 100) || 0;
  const filledBars = Math.round((percentage / 100) * totalBars);

  // Create array of segments (default 10, but can be dynamic)
  const segments = Array.from({ length: totalBars }, (_, index) => ({
    id: index,
    isActive: index < filledBars,
  }));

  return (
    <SurfaceCard>
      {/* Header */}
      <SurfaceCard.Header>
        <SurfaceCard.Title>{title}</SurfaceCard.Title>
        <span className={badge()}>{percentage}%</span>
      </SurfaceCard.Header>

      <div className="flex flex-col gap-4">
        {/* Progress Bar */}
        <div className={progressContainer()}>
          {segments.map((segmentItem) => (
            <div
              key={segmentItem.id}
              className={cn(
                segment(),
                segmentItem.isActive ? segmentActive() : segmentInactive()
              )}
              aria-label={segmentItem.isActive ? "Completed" : "Not completed"}
            />
          ))}
        </div>

        {/* Footer */}
        <p className={footer()}>
          Completed{" "}
          <span className="font-bold">
            {currentProgress} / {totalProgress} {label}
          </span>
        </p>
      </div>
    </SurfaceCard>
  );
};

export default ProgressBar;
