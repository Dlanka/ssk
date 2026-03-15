"use client";

import React, { useCallback, useEffect } from "react";
import { Button } from "@/components/ui";
import { useFormContext } from "react-hook-form";
import { OverallScoreMatrixRow } from "./OverallScoreMatrixRow";
import type {
  AssessmentConfigurationFormData,
  ScoreMatrixRow,
} from "../../schemas/assessment-configuration.schema";

/** Returns next grade letter A–Z; after Z cycles to A. */
function getNextGrade(current: string): string {
  const upper = (current || "A").trim().toUpperCase();
  const code = upper.charCodeAt(0);
  if (code >= 65 && code < 90) return String.fromCharCode(code + 1);
  if (code === 90) return "A";
  return "A";
}

export function OverallScoreMatrix() {
  const { watch, setValue, handleSubmit } =
    useFormContext<AssessmentConfigurationFormData>();
  const scoreMatrix = watch("scoreMatrix") ?? [];
  const scoreMinKeys = scoreMatrix.map((r) => r.scoreMin).join(",");

  // First row: scoreMax always 100. Row i (i >= 1): scoreMax = row i-1 scoreMin - 1; clamp scoreMin <= scoreMax
  useEffect(() => {
    if (!scoreMatrix?.length) return;
    const next = scoreMatrix.map((row) => ({ ...row }));
    let changed = false;
    if (next[0].scoreMax !== 100) {
      next[0].scoreMax = 100;
      changed = true;
    }
    for (let i = 1; i < next.length; i++) {
      const expectedMax = Math.max(0, next[i - 1].scoreMin - 1);
      if (next[i].scoreMax !== expectedMax) {
        next[i].scoreMax = expectedMax;
        changed = true;
      }
      if (next[i].scoreMin > next[i].scoreMax) {
        next[i].scoreMin = next[i].scoreMax;
        changed = true;
      }
    }
    if (changed) {
      setValue("scoreMatrix", next, { shouldDirty: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- scoreMinKeys is stable trigger; scoreMatrix reference changes every render
  }, [scoreMinKeys, setValue]);

  const addOption = () => {
    const last = scoreMatrix[scoreMatrix.length - 1];
    const newRow: ScoreMatrixRow = last
      ? {
          scoreMin: 0,
          scoreMax: Math.max(0, last.scoreMin - 1),
          description: "New",
          grade: getNextGrade(last.grade),
          passFail: "Pass",
        }
      : {
          scoreMin: 0,
          scoreMax: 0,
          description: "",
          grade: "A",
          passFail: "Pass",
        };
    setValue("scoreMatrix", [...scoreMatrix, newRow], { shouldDirty: true });
  };

  const removeRow = (index: number) => {
    const next = scoreMatrix.filter((_, i) => i !== index);
    setValue("scoreMatrix", next, { shouldDirty: true });
  };

  const onRowBlur = useCallback(() => {
    handleSubmit(
      () => {},
      () => {}
    )();
  }, [handleSubmit]);

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex flex-col gap-1">
        <h4 className="text-base font-semibold leading-6 text-black tracking-normal">
          Overall Score Matrix
        </h4>
        <p className="text-xs font-normal italic leading-4 text-neutral-variant-500 min-w-full">
          Define how overall percentage scores are converted into grades. This
          matrix determines how learners receive grades once the final score is
          calculated.
        </p>
      </div>
      <div className="flex flex-col gap-2.5 w-full">
        <div className="border border-primary-200 rounded-lg overflow-hidden w-full">
          <table className="w-full border-collapse">
            <thead>
              <tr className="h-10 bg-primary-50">
                <th className="px-4 py-3 text-left text-base font-semibold leading-6 text-black">
                  Score
                </th>
                <th className="px-4 py-3 text-left text-base font-semibold leading-6 text-black">
                  Description
                </th>
                <th className="px-4 py-3 text-center text-base font-semibold leading-6 text-black">
                  Grade
                </th>
                <th className="px-4 py-3 text-left text-base font-semibold leading-6 text-black">
                  Pass/Fail
                </th>
                <th className="px-4 py-3 text-right text-base font-semibold leading-6 text-black w-24">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {scoreMatrix.map((_, index) => (
                <OverallScoreMatrixRow
                  key={index}
                  index={index}
                  isLastRow={index === scoreMatrix.length - 1}
                  onDelete={removeRow}
                  onRowBlur={onRowBlur}
                />
              ))}
            </tbody>
          </table>
        </div>
        <Button
          type="button"
          label="Add Option"
          leadingIcon="plus"
          variant="outlined"
          shape="rounded"
          tone="neutral-variant"
          size="sm"
          onClick={addOption}
          className="w-full"
        />
      </div>
    </div>
  );
}
