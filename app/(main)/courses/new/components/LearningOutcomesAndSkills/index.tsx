"use client";

import { WhatYoullLearnSection } from "./WhatYoullLearnSection";
import { SkillsStudentWillGainSection } from "./SkillsStudentWillGainSection";
import { UsefulForRolesLikeSection } from "./UsefulForRolesLikeSection";
import { ByEndOfCourseSection } from "./ByEndOfCourseSection";

export function LearningOutcomesAndSkills() {
  return (
    <div className="grid md:grid-cols-12 gap-4">
      <div className="col-span-7 flex flex-col gap-4">
        <WhatYoullLearnSection />
        <ByEndOfCourseSection />
      </div>
      <div className="col-span-5 flex flex-col gap-4">
        <SkillsStudentWillGainSection />
        <UsefulForRolesLikeSection />
      </div>
    </div>
  );
}

export { WhatYoullLearnSection } from "./WhatYoullLearnSection";
export { SkillsStudentWillGainSection } from "./SkillsStudentWillGainSection";
export { UsefulForRolesLikeSection } from "./UsefulForRolesLikeSection";
export { ByEndOfCourseSection } from "./ByEndOfCourseSection";
