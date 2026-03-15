"use client";

import React, { useState } from "react";
import { courseContentAccordion } from "./course-content-accordion.tv";
import { CourseContentAccordionProps } from "@/types/course";
import ModuleItem from "./ModuleItem";

const CourseContentAccordion = ({
  modules,
  onModuleToggle,
  onLessonClick,
  defaultExpandedModules = [],
}: CourseContentAccordionProps) => {
  // Initialize expanded state - expand first module by default if no defaultExpandedModules provided
  const [expandedModules, setExpandedModules] = useState<Set<string>>(() => {
    if (defaultExpandedModules.length > 0) {
      return new Set(defaultExpandedModules);
    }
    // Expand first unlocked module by default
    const firstUnlockedModule = modules.find((m) => !m.isLocked);
    return firstUnlockedModule ? new Set([firstUnlockedModule.id]) : new Set();
  });

  const handleModuleToggle = (moduleId: string) => {
    setExpandedModules((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(moduleId)) {
        newSet.delete(moduleId);
        onModuleToggle?.(moduleId, false);
      } else {
        newSet.add(moduleId);
        onModuleToggle?.(moduleId, true);
      }
      return newSet;
    });
  };

  const handleLessonClick = (moduleId: string, lessonId: string) => {
    onLessonClick?.(moduleId, lessonId);
  };

  return (
    <div className={courseContentAccordion()}>
      <div className="space-y-4">
        {modules.map((module) => (
          <ModuleItem
            key={module.id}
            module={module}
            isExpanded={expandedModules.has(module.id)}
            onToggle={() => handleModuleToggle(module.id)}
            onLessonClick={(lessonId) => handleLessonClick(module.id, lessonId)}
          />
        ))}
      </div>
    </div>
  );
};

export default CourseContentAccordion;
