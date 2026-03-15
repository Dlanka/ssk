"use client";

import React from "react";
import Icon from "@/components/ui/Icon";
import { moduleItem, moduleHeader, moduleContent } from "./module-item.tv";
import { Module } from "@/types/course";
import LessonItem from "../LessonItem";

interface ModuleItemProps {
  module: Module;
  isExpanded: boolean;
  onToggle: () => void;
  onLessonClick?: (lessonId: string) => void;
  className?: string;
  isCompact?: boolean;
}

const ModuleItem = ({
  module,
  isExpanded,
  onToggle,
  onLessonClick,
  className,
  isCompact = false,
}: ModuleItemProps) => {
  const formatDuration = (minutes: number) => {
    return `${minutes}min`;
  };

  const formatSummary = () => {
    return `${module.lessonCount} ${
      module.lessonCount === 1 ? "Lesson" : "Lessons"
    }`;
  };

  const handleHeaderClick = () => {
    // Optionally prevent expansion if locked
    // if (module.isLocked) return;
    onToggle();
  };

  return (
    <div
      className={moduleItem({
        isExpanded,
        isLocked: module.isLocked,
        className,
      })}
    >
      {/* Module Header */}
      <div
        className={moduleHeader({ isExpanded })}
        onClick={handleHeaderClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleHeaderClick();
          }
        }}
        aria-expanded={isExpanded}
        aria-controls={`module-content-${module.id}`}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1 min-w-0 pr-4">
            {/* Module Title */}
            <h3 className="text-lg font-semibold text-primary-950 leading-relaxed">
              {module.title}
            </h3>

            {/* Description - Only visible when expanded */}
            {!isCompact && isExpanded && module.description && (
              <p className="text-xs text-primary-950 mb-1">
                {module.description}
              </p>
            )}

            {/* Summary */}
            <div className="flex items-center gap-2">
              <span className="flex gap-2 text-sm items-center ">
                <span className="text-neutral-500">{formatSummary()}</span>
                <span className="block h-5 border-r border-black w-px shrink-0"></span>
                <span className="text-neutral-500">
                  {formatDuration(module.duration)}
                </span>
              </span>
              {module.isLocked && (
                <Icon
                  name="lock"
                  size={16}
                  className="text-black"
                  strokeWidth={1}
                />
              )}
            </div>
          </div>

          {/* Toggle Icon */}
          <div className="shrink-0">
            <Icon
              name={isExpanded ? "arrow-up" : "arrow-down"}
              size={24}
              className="text-primary-950"
              strokeWidth={1}
            />
          </div>
        </div>
      </div>

      {/* Module Content - Lessons List */}
      {isExpanded && (
        <div
          id={`module-content-${module.id}`}
          className={moduleContent()}
          role="region"
          aria-labelledby={`module-header-${module.id}`}
        >
          {module.lessons && module.lessons.length > 0 ? (
            <div className="space-y-1">
              {module.lessons.map((lesson) => (
                <LessonItem
                  key={lesson.id}
                  lesson={lesson}
                  isActive={lesson.isActive}
                  isCompleted={lesson.isCompleted}
                  onClick={() => onLessonClick?.(lesson.id)}
                />
              ))}
            </div>
          ) : (
            <p className="text-sm text-neutral-variant-500 py-4 text-center">
              No lessons available
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default ModuleItem;
