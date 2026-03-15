"use client";

import { CourseCurriculumSection } from "./CourseCurriculumSection";

export function CourseStructureAndContent() {
  return (
    <div className="flex flex-col gap-4">
      <CourseCurriculumSection />
    </div>
  );
}

export { CourseCurriculumSection } from "./CourseCurriculumSection";
export { AddModuleForm } from "./components/AddModuleForm";
export { ModuleList } from "./components/ModuleList";
