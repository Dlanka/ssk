import React from "react";
import { CourseContentAccordion } from "@/components/ui/CourseContentAccordion";
import { type Module } from "@/types/course";
import { Divider } from "@/components/ui";
import { formatMinutes } from "@/utils/format-duration";

interface CourseContentProps {
  modules: number;
  lessons: number;
  totalDuration: number;
  modulesList: Module[];
  onModuleToggle: (moduleId: string, isExpanded: boolean) => void;
  onLessonClick: (moduleId: string, lessonId: string) => void;
}

const CourseContent = ({
  modules,
  lessons,
  totalDuration,
  modulesList,
  onModuleToggle,
  onLessonClick,
}: CourseContentProps) => {
  return (
    <section className="w-full relative">
      <div className="overflow-hidden">
        <div className="pb-4 md:pb-5">
          <div className="text-xl md:text-2xl font-semibold text-primary-900">
            Course Content
          </div>
          <div className="flex items-center text-sm text-neutral-500 font-medium gap-4">
            <span>{modules} modules</span>
            <span className="block h-5 border-r border-black w-px shrink-0"></span>
            <span>{lessons} lessons</span>
            <span className="block h-5 border-r border-black w-px shrink-0"></span>
            <span>{formatMinutes(totalDuration)} total length</span>
          </div>
        </div>

        <div className="overflow-y-auto max-h-[540px] border border-neutral-200 rounded-2xl px-4 py-2">
          <CourseContentAccordion
            modules={modulesList}
            onModuleToggle={onModuleToggle}
            onLessonClick={onLessonClick}
          />
        </div>
      </div>
      <div className="">
        <Divider spaceY="40" />
      </div>
    </section>
  );
};

export default CourseContent;
