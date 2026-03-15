"use client";

import { SectionWithHeader } from "@/components/ui";
import { CompletionModeField } from "./CompletionModeField";
import { OverallScoreMatrix } from "./OverallScoreMatrix";

export function CourseCompletionLogicSection() {
  return (
    <SectionWithHeader
      iconName="user-round-key"
      title="Course Completion Logic"
      subtitle="Define what learners must complete to finish this course."
    >
      <div className="flex flex-col gap-6 w-full max-w-[768px]">
        <CompletionModeField />
        <OverallScoreMatrix />
      </div>
    </SectionWithHeader>
  );
}
