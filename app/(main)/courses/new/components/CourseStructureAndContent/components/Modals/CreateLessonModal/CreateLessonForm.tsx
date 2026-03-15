"use client";

import { useForm, useWatch, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createLessonSchema,
  defaultCreateLessonValues,
  LESSON_TYPE_OPTIONS,
  LESSON_DURATION_OPTIONS,
  type CreateLessonFormData,
} from "../../../../../schemas/create-lesson.schema";
import {
  FromGroup,
  InputField,
  SelectField,
  TextAreaField,
} from "@/components/ui/Form";
import { Button } from "@/components/ui";
import { MediaLessonPanel } from "./MediaLessonPanel";
import { TextLessonPanel } from "./TextLessonPanel";

interface CreateLessonFormProps {
  onClose: () => void;
  onSubmit: (data: CreateLessonFormData) => void;
}

export function CreateLessonForm({ onClose, onSubmit }: CreateLessonFormProps) {
  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CreateLessonFormData>({
    resolver: zodResolver(createLessonSchema),
    defaultValues: defaultCreateLessonValues,
  });

  const lessonType =
    useWatch({
      control,
      name: "lessonType",
      defaultValue: defaultCreateLessonValues.lessonType,
    }) ?? "video";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 flex-1 overflow-hidden"
    >
      {/* Main content: left sidebar + right panel */}
      <div className="flex gap-2 flex-1 min-h-0 bg-slate-50 rounded p-4 ">
        {/* Left sidebar */}
        <div className="flex flex-col gap-1.5 w-[251px] shrink-0">
          <FromGroup
            label="Lesson Title"
            required
            errorMessage={errors.lessonTitle?.message}
          >
            <InputField
              type="text"
              placeholder="Enter your lesson title"
              aria-invalid={!!errors.lessonTitle}
              {...register("lessonTitle")}
            />
          </FromGroup>

          <FromGroup
            label="Lesson Type"
            required
            errorMessage={errors.lessonType?.message}
          >
            <Controller
              name="lessonType"
              control={control}
              render={({ field }) => (
                <SelectField
                  options={[...LESSON_TYPE_OPTIONS]}
                  aria-invalid={!!errors.lessonType}
                  value={field.value}
                  onChange={(e) => {
                    const value =
                      (e as React.ChangeEvent<HTMLSelectElement>).target
                        ?.value ?? "";
                    field.onChange(value);
                    setValue("videoUrl", "");
                  }}
                  onBlur={field.onBlur}
                  name={field.name}
                  ref={field.ref}
                />
              )}
            />
          </FromGroup>

          <FromGroup
            label="Lesson Description"
            errorMessage={errors.lessonDescription?.message}
          >
            <TextAreaField
              placeholder="Enter transcript"
              rows={3}
              className="h-full min-h-[72px] max-h-[150px] resize-y"
              {...register("lessonDescription")}
            />
          </FromGroup>

          <FromGroup
            label="Lesson Duration"
            required
            errorMessage={errors.lessonDuration?.message}
          >
            <Controller
              name="lessonDuration"
              control={control}
              render={({ field }) => (
                <SelectField
                  options={[...LESSON_DURATION_OPTIONS]}
                  aria-invalid={!!errors.lessonDuration}
                  value={field.value}
                  onChange={(e) =>
                    field.onChange(
                      (e as React.ChangeEvent<HTMLSelectElement>).target
                        ?.value ?? ""
                    )
                  }
                  onBlur={field.onBlur}
                  name={field.name}
                  ref={field.ref}
                />
              )}
            />
          </FromGroup>
        </div>

        {/* Right panel: changes by lesson type */}
        <div className="flex-1 flex flex-col gap-1 min-w-0 pt-2">
          {(lessonType === "video" || lessonType === "audio") && (
            <MediaLessonPanel
              variant={lessonType}
              control={control}
              register={register}
              errors={errors}
            />
          )}
          {lessonType === "text" && (
            <TextLessonPanel control={control} errors={errors} />
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="flex gap-2 justify-end shrink-0">
        <Button
          type="button"
          label="Cancel"
          variant="filled"
          shape="rounded"
          tone="neutral-variant"
          size="md"
          leadingIcon="x"
          onClick={onClose}
        />
        <Button
          type="submit"
          label="Save"
          variant="filled"
          shape="rounded"
          tone="primary"
          size="md"
          leadingIcon="circle-check"
          disabled={isSubmitting}
        />
      </div>
    </form>
  );
}
