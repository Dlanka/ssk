"use client";

import { BasicCourseInformationSection } from "./BasicCourseInformationSection";
import { MediaAndBrandingSection } from "./MediaAndBrandingSection";
import { CourseAvailabilitySection } from "./CourseAvailabilitySection";

export function BasicCourseInfo() {
  return (
    <div className="grid md:grid-cols-12 gap-4">
      <div className="col-span-7">
        <BasicCourseInformationSection />
      </div>
      <div className="col-span-5 flex flex-col gap-4">
        <MediaAndBrandingSection />
        <CourseAvailabilitySection />
      </div>
    </div>
  );
}

export { BasicCourseInformationSection } from "./BasicCourseInformationSection";
export { MediaAndBrandingSection } from "./MediaAndBrandingSection";
export { CourseAvailabilitySection } from "./CourseAvailabilitySection";
