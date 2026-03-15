"use client";

import { Controller } from "react-hook-form";
import {
  FromGroup,
  InputField,
  TextAreaField,
  FileUpload,
} from "@/components/ui/Form";
import type { FileWithBase64 } from "@/components/ui/Form";
import type { CreateLessonFormData } from "../../../../../schemas/create-lesson.schema";

const MEDIA_LABELS = {
  video: {
    lessonLabel: "Video Lesson",
    urlPlaceholder: "Enter video URL",
    uploadAriaLabel: "Upload video",
    accept: "video/mp4,video/webm,video/ogg",
    formatHint: "MP4, WebM, OGG",
  },
  audio: {
    lessonLabel: "Audio Lesson",
    urlPlaceholder: "Enter audio URL",
    uploadAriaLabel: "Upload audio",
    accept: "audio/mpeg,audio/mp3,audio/wav,audio/ogg",
    formatHint: "MP3, WAV, OGG",
  },
} as const;

export interface MediaLessonPanelProps {
  variant: "video" | "audio";
  control: import("react-hook-form").Control<CreateLessonFormData>;
  register: import("react-hook-form").UseFormRegister<CreateLessonFormData>;
  errors: import("react-hook-form").FieldErrors<CreateLessonFormData>;
}

export function MediaLessonPanel({
  variant,
  control,
  register,
  errors,
}: MediaLessonPanelProps) {
  const labels = MEDIA_LABELS[variant];
  return (
    <div className="flex gap-2 flex-1 min-h-0">
      <div className="flex flex-col gap-1 flex-1 min-w-0">
        <div className="h-full">
          <FromGroup
            label={labels.lessonLabel}
            required
            errorMessage={errors.videoUrl?.message}
            className="h-full"
            childrenClassName="h-full"
          >
            <Controller
              name="videoFile"
              control={control}
              render={({ field }) => (
                <FileUpload
                  accept={labels.accept}
                  formatHint={labels.formatHint}
                  dimensionHint=""
                  onFiles={(files: FileWithBase64[]) => {
                    field.onChange(files[0] ?? null);
                  }}
                  className="min-h-[120px] h-full"
                  aria-label={labels.uploadAriaLabel}
                />
              )}
            />
          </FromGroup>
        </div>

        <FromGroup label="" errorMessage={undefined}>
          <InputField
            type="url"
            placeholder={labels.urlPlaceholder}
            aria-invalid={!!errors.videoUrl}
            {...register("videoUrl")}
            className="w-full h-9"
          />
        </FromGroup>
      </div>

      <div className="flex flex-col gap-1 w-52 shrink-0 h-full">
        <FromGroup
          className="h-full"
          label="Transcript"
          errorMessage={errors.transcript?.message}
          childrenClassName="h-full"
        >
          <TextAreaField
            placeholder="Enter transcript"
            rows={6}
            className="min-h-[120px] resize-y h-full"
            {...register("transcript")}
          />
        </FromGroup>
      </div>
    </div>
  );
}
