"use client";

import React from "react";
import Icon from "@/components/ui/Icon";
import { lessonItem, LessonItemVariants } from "./lesson-item.tv";
import { Lesson } from "@/types/course";

interface LessonItemProps extends LessonItemVariants {
  lesson: Lesson;
  onClick?: () => void;
  className?: string;
}

const LessonItem = ({
  lesson,
  onClick,
  isActive,
  isCompleted,
  className,
}: LessonItemProps) => {
  const formatDuration = (minutes: number) => {
    return `${minutes}min`;
  };

  return (
    <div
      className={lessonItem({ isActive, isCompleted, className })}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick?.();
        }
      }}
      aria-label={`${lesson.title} - ${formatDuration(lesson.duration)}`}
    >
      {/* Video Icon - Teal square with play button */}
      <div className="shrink-0 w-13 h-13 bg-accent-800 rounded-lg flex items-center justify-center">
        <Icon
          name="tv-minimal-play"
          className="text-white"
          size={20}
          strokeWidth={1}
        />
      </div>

      {/* Lesson Title and Duration */}
      <div className="flex-1 min-w-0 flex flex-col gap-1">
        <h4 className="text-lg font-medium text-primary-950 truncate">
          {lesson.title}
        </h4>
        <div className="flex items-center gap-2">
          <Icon
            name="clock-8"
            size={20}
            className="text-neutral-500"
            strokeWidth={1}
          />
          <span className="text-sm text-neutral-variant-500">
            {formatDuration(lesson.duration)}
          </span>
        </div>
      </div>

      {/* Status Indicator */}
      {isCompleted && !isActive && (
        <div className="shrink-0 w-5 h-5 bg-success-500 rounded-full flex items-center justify-center">
          <Icon name="check" size={12} className="text-white" strokeWidth={3} />
        </div>
      )}
    </div>
  );
};

export default LessonItem;
