"use client";

import React, { useRef, useCallback } from "react";
import { Controller } from "react-hook-form";
import { IconButton } from "@/components/ui";
import { InputField, SelectField } from "@/components/ui/Form";
import type { AssessmentConfigurationFormData } from "../../schemas/assessment-configuration.schema";
import { cn } from "tailwind-variants";

const PASS_FAIL_OPTIONS = [
  { value: "Pass", label: "Pass" },
  { value: "Fail", label: "Fail" },
] as const;

interface OverallScoreMatrixRowProps {
  index: number;
  isLastRow?: boolean;
  onDelete: (index: number) => void;
  onRowBlur: () => void;
}

function clampScore(v: number): number {
  return Math.min(100, Math.max(0, v));
}

export function OverallScoreMatrixRow({
  index,
  isLastRow = false,
  onDelete,
  onRowBlur,
}: OverallScoreMatrixRowProps) {
  const rowRef = useRef<HTMLTableRowElement>(null);

  const handleBlur = useCallback(() => {
    // After focus leaves, check if focus is still inside this row; if not, trigger submit
    setTimeout(() => {
      if (rowRef.current && !rowRef.current.contains(document.activeElement)) {
        onRowBlur();
      }
    }, 0);
  }, [onRowBlur]);

  return (
    <tr
      ref={rowRef}
      onBlur={handleBlur}
      className={cn(
        "bg-white hover:bg-neutral-50/50",
        isLastRow ? "border-b-0" : "border-b border-neutral-300"
      )}
    >
      <td className="px-4 py-2 align-middle">
        <div className="flex items-center gap-1">
          <Controller<
            AssessmentConfigurationFormData,
            `scoreMatrix.${number}.scoreMin`
          >
            name={`scoreMatrix.${index}.scoreMin` as const}
            render={({ field }) => (
              <InputField
                type="number"
                min={0}
                max={100}
                value={field.value}
                onChange={(e) => {
                  const n = clampScore(Number(e.target.value) || 0);
                  field.onChange(n);
                }}
                onBlur={() => {
                  field.onBlur();
                  handleBlur();
                }}
                className="w-14 h-9 text-sm px-1"
                aria-label="Score min"
              />
            )}
          />
          <span className="text-neutral-500 shrink-0">-</span>
          <Controller<
            AssessmentConfigurationFormData,
            `scoreMatrix.${number}.scoreMax`
          >
            name={`scoreMatrix.${index}.scoreMax` as const}
            render={({ field }) => (
              <InputField
                type="number"
                min={0}
                max={100}
                value={index === 0 ? 100 : field.value}
                readOnly={true}
                onBlur={() => {
                  field.onBlur();
                  handleBlur();
                }}
                className="w-14 h-9 text-sm px-1 bg-neutral-100"
                aria-label="Score max"
              />
            )}
          />
        </div>
      </td>
      <td className="px-4 py-2 align-middle">
        <Controller<
          AssessmentConfigurationFormData,
          `scoreMatrix.${number}.description`
        >
          name={`scoreMatrix.${index}.description` as const}
          render={({ field }) => (
            <InputField
              type="text"
              value={field.value}
              onChange={field.onChange}
              onBlur={() => {
                field.onBlur();
                handleBlur();
              }}
              className="w-full min-w-[101px] h-9 text-sm"
              aria-label="Description"
            />
          )}
        />
      </td>
      <td className="px-4 py-2 align-middle text-center">
        <Controller<
          AssessmentConfigurationFormData,
          `scoreMatrix.${number}.grade`
        >
          name={`scoreMatrix.${index}.grade` as const}
          render={({ field }) => (
            <InputField
              type="text"
              value={field.value}
              onChange={field.onChange}
              onBlur={() => {
                field.onBlur();
                handleBlur();
              }}
              className="w-12 h-9 text-sm text-center mx-auto"
              aria-label="Grade"
            />
          )}
        />
      </td>
      <td className="px-4 py-2 align-middle">
        <Controller<
          AssessmentConfigurationFormData,
          `scoreMatrix.${number}.passFail`
        >
          name={`scoreMatrix.${index}.passFail` as const}
          render={({ field }) => (
            <SelectField
              options={[...PASS_FAIL_OPTIONS]}
              value={field.value}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                field.onChange(e.target.value as "Pass" | "Fail")
              }
              onBlur={() => {
                field.onBlur();
                handleBlur();
              }}
              className="min-w-[80px] h-8 text-sm"
              aria-label="Pass/Fail"
            />
          )}
        />
      </td>
      <td className="px-4 py-2 align-middle">
        <div className="flex gap-2 items-center justify-end">
          <IconButton
            name="trash"
            label="Delete row"
            size="sm"
            tone="primary"
            onClick={() => onDelete(index)}
          />
        </div>
      </td>
    </tr>
  );
}
