"use client";

import { useState } from "react";
import { Button, SectionWithHeader } from "@/components/ui";
import { AddModuleForm } from "./components/AddModuleForm";
import { ModuleList } from "./components/ModuleList";
import { CreateLessonModal } from "./components/Modals/CreateLessonModal";
import { CreateQuizModal } from "./components/Modals/CreateQuizModal";
import type { AddModuleFormData } from "../../schemas/add-module.schema";

export function CourseCurriculumSection() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleAddModuleClick = () => setIsFormOpen(true);

  const handleCancel = () => setIsFormOpen(false);

  const handleSubmit = (
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- data will be used when persist is implemented
    _data: AddModuleFormData
  ) => {
    // TODO: persist module (e.g. to store or API)
    setIsFormOpen(false);
  };

  return (
    <SectionWithHeader iconName="library-big" title="Course Curriculum">
      {isFormOpen ? (
        <AddModuleForm onCancel={handleCancel} onSubmit={handleSubmit} />
      ) : (
        <>
          <CreateLessonModal />
          <CreateQuizModal quizType="ModuleQuiz" />
          <div className="px-6 flex flex-col gap-4 overflow-hidden">
            <ModuleList />
            <Button
              type="button"
              label="Add Module"
              variant="outlined"
              shape="rounded"
              tone="neutral-variant"
              size="md"
              leadingIcon="plus"
              className="w-full"
              onClick={handleAddModuleClick}
            />
          </div>
        </>
      )}
    </SectionWithHeader>
  );
}
