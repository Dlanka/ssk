"use client";

import { useCreateLessonModalStore } from "@/stores/create-lesson-modal.store";
import BaseModal from "@/components/ui/BaseModal";
import { LinkWithIcon } from "@/components/ui/LinkWithIcon";
import { CreateLessonForm } from "./CreateLessonForm";
import type { CreateLessonFormData } from "../../../../../schemas/create-lesson.schema";

export function CreateLessonModal() {
  const isOpen = useCreateLessonModalStore((s) => s.isOpen);
  const close = useCreateLessonModalStore((s) => s.close);

  if (!isOpen) return null;

  const handleSubmit = (_data: CreateLessonFormData) => {
    // TODO: persist lesson (e.g. to store or API) and attach to module
    close();
  };

  return (
    <BaseModal
      contentClassName="max-w-[1200px] w-full max-h-[calc(100vh-2rem)] p-6 flex flex-col overflow-hidden"
      visibility={isOpen}
      closeOnOutsideClick={false}
      onClose={close}
      radius="2xl"
    >
      <BaseModal.Header
        title="Create Lesson"
        rightActionsClassName="mt-7"
        rightActions={
          <LinkWithIcon label="Preview" icon="eye" onClick={() => {}} />
        }
      />
      <CreateLessonForm onClose={close} onSubmit={handleSubmit} />
    </BaseModal>
  );
}
