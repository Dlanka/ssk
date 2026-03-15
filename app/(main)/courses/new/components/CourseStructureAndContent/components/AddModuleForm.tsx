"use client";

import { FromGroup, InputField, RichTextEditor } from "@/components/ui/Form";
import { Button } from "@/components/ui";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  addModuleSchema,
  defaultAddModuleValues,
  type AddModuleFormData,
} from "../../../schemas/add-module.schema";

export interface AddModuleFormProps {
  onCancel: () => void;
  onSubmit: (data: AddModuleFormData) => void;
}

export function AddModuleForm({ onCancel, onSubmit }: AddModuleFormProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AddModuleFormData>({
    resolver: zodResolver(addModuleSchema),
    defaultValues: defaultAddModuleValues,
  });

  const handleCancel = () => {
    onCancel();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 w-full"
    >
      <FromGroup
        label="Module Title"
        required
        errorMessage={errors.moduleTitle?.message}
      >
        <InputField
          type="text"
          placeholder="Enter your module title"
          aria-invalid={!!errors.moduleTitle}
          {...register("moduleTitle")}
          className="w-full"
        />
      </FromGroup>

      <FromGroup
        label="Module Description"
        required
        errorMessage={errors.moduleDescription?.message}
      >
        <Controller
          name="moduleDescription"
          control={control}
          render={({ field }) => (
            <RichTextEditor
              value={field.value}
              onChange={field.onChange}
              placeholder="Write the module description…"
              minHeight={228}
            />
          )}
        />
      </FromGroup>

      <div className="flex gap-4 justify-end">
        <Button
          type="button"
          label="Cancel Module"
          variant="filled"
          shape="rounded"
          tone="neutral-variant"
          size="md"
          onClick={handleCancel}
        />
        <Button
          type="submit"
          label="Save Module"
          variant="filled"
          shape="rounded"
          tone="neutral-variant"
          size="md"
          disabled={isSubmitting}
        />
      </div>
    </form>
  );
}
