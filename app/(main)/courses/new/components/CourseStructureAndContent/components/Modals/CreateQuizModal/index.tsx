"use client";

import React, { useState } from "react";
import { useForm, FormProvider, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import BaseModal from "@/components/ui/BaseModal";
import { Button } from "@/components/ui";
import Icon from "@/components/ui/Icon";
import { CreateQuizModalHeader } from "./CreateQuizModalHeader";
import { QuizSettingsForm } from "../../../../../shared/QuizSettingsForm";
import { CreateQuizForm } from "./CreateQuizForm";
import {
  createQuizSchema,
  createQuizDefaultValues,
  type CreateQuizFormData,
} from "../../../../../schemas/create-quiz.schema";
import {
  useCreateQuizModalStore,
  type QuizModalType,
} from "@/stores/create-quiz-modal.store";
import { cn } from "tailwind-variants";

export const CREATE_QUIZ_FORM_ID = "create-quiz-form";

export interface CreateQuizModalProps {
  /** Must be set before opening; determines behavior (e.g. ModuleQuiz shows Explanation) */
  quizType: QuizModalType;
}

export function CreateQuizModal({ quizType }: CreateQuizModalProps) {
  const isOpen = useCreateQuizModalStore((s) => s.isOpen);
  const currentType = useCreateQuizModalStore((s) => s.quizType);
  const close = useCreateQuizModalStore((s) => s.close);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const methods = useForm<CreateQuizFormData>({
    resolver: zodResolver(createQuizSchema) as Resolver<CreateQuizFormData>,
    defaultValues: createQuizDefaultValues(),
  });

  if (!isOpen) return null;

  const handleSubmit = (data: CreateQuizFormData) => {
    // TODO: persist quiz (e.g. to store or API)
    void data;
    close();
  };

  const handlePreview = () => {
    // TODO: open preview
  };

  return (
    <BaseModal
      contentClassName={cn(
        "max-w-[720px] w-full max-h-[calc(100vh-2rem)] p-6 flex flex-col overflow-hidden",
        isSettingsOpen && "max-w-[1170px]"
      )}
      visibility={isOpen}
      closeOnOutsideClick={false}
      onClose={close}
      radius="2xl"
      scrollable={false}
    >
      <CreateQuizModalHeader
        onPreview={handlePreview}
        onSettingsClick={() => setIsSettingsOpen((v) => !v)}
        isSettingsOpen={isSettingsOpen}
      />

      <div className="overflow-y-auto flex-1 min-h-0">
        <FormProvider {...methods}>
          <div className="flex gap-4 flex-1 min-h-0 ">
            {/* Quiz Settings */}
            {isSettingsOpen && (
              <div className="w-[380px] shrink-0 overflow-auto border border-neutral-200 flex flex-col rounded-lg">
                <div className="p-4 bg-primary-50">
                  <div className="flex items-center gap-2">
                    <Icon
                      name="settings"
                      size={24}
                      className="text-primary-950 shrink-0"
                    />
                    <h3 className="text-base font-semibold text-primary-950">
                      Quiz Settings
                    </h3>
                  </div>
                </div>

                <div className="flex-1 min-h-0 overflow-auto p-4">
                  <QuizSettingsForm<CreateQuizFormData>
                    control={methods.control}
                    namePrefix="settings"
                    errors={methods.formState.errors.settings}
                  />
                </div>
              </div>
            )}

            {/* Quiz Form */}
            <div className="flex-1 min-w-0 flex flex-col">
              <CreateQuizForm
                formId={CREATE_QUIZ_FORM_ID}
                quizType={currentType ?? quizType}
                onSubmit={handleSubmit}
              />
            </div>
          </div>
        </FormProvider>
      </div>

      <div className="flex gap-2 justify-end shrink-0 pt-4">
        <Button
          type="button"
          label="Cancel"
          variant="filled"
          shape="rounded"
          tone="neutral-variant"
          size="md"
          leadingIcon="circle-x"
          onClick={close}
        />
        <Button
          type="submit"
          form={CREATE_QUIZ_FORM_ID}
          label="Save"
          variant="filled"
          shape="rounded"
          tone="primary"
          size="md"
          leadingIcon="save"
          disabled={methods.formState.isSubmitting}
        />
      </div>
    </BaseModal>
  );
}
