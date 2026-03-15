"use client";

import { AssessmentTypesSection } from "./AssessmentTypesSection";
import { CourseCompletionLogicSection } from "./CourseCompletionLogicSection";

export function AssessmentConfiguration() {
  return (
    <div className="flex flex-col gap-6 w-full">
      <AssessmentTypesSection />
      <CourseCompletionLogicSection />
    </div>
  );
}

export { AssessmentTypesSection } from "./AssessmentTypesSection";
export { CourseCompletionLogicSection } from "./CourseCompletionLogicSection";
export { AssessmentTypeAccordion } from "./AssessmentTypeAccordion";
export { CompletionModeField } from "./CompletionModeField";
export { OverallScoreMatrix } from "./OverallScoreMatrix";
export { OverallScoreMatrixRow } from "./OverallScoreMatrixRow";
