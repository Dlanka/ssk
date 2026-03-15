"use client";

import React, { useState } from "react";
import { FromGroup, SelectField } from "@/components/ui/Form";
import { useFormContext } from "react-hook-form";
import { InstructorChip } from "./InstructorChip";
import type { InstructorInformationFormData } from "../../schemas/instructor-information.schema";

export interface InstructorOption {
  id: string;
  name: string;
  role: string;
  avatarUrl?: string | null;
}

const MOCK_INSTRUCTORS: InstructorOption[] = [
  {
    id: "1",
    name: "Johnathan McGrill",
    role: "Business Development",
    avatarUrl: undefined,
  },
  {
    id: "2",
    name: "Esmeralda Rosales",
    role: "Production Management",
    avatarUrl: undefined,
  },
  {
    id: "3",
    name: "Montgomery Finch",
    role: "Supply Chain Optimization",
    avatarUrl: undefined,
  },
];

export function InstructorSelectionPanel() {
  const { watch, setValue } =
    useFormContext<InstructorInformationFormData>();
  const [selectValue, setSelectValue] = useState("");

  const selectedIds = watch("selectedInstructorIds") ?? [];
  const primaryId = watch("primaryInstructorId");

  const selectedInstructors = selectedIds
    .map((id) => MOCK_INSTRUCTORS.find((i) => i.id === id))
    .filter((i): i is InstructorOption => i != null);

  const handleAddInstructor = (instructorId: string) => {
    if (selectedIds.includes(instructorId)) return;
    setValue("selectedInstructorIds", [...selectedIds, instructorId], {
      shouldDirty: true,
    });
    setSelectValue("");
  };

  const handleRemove = (instructorId: string) => {
    setValue(
      "selectedInstructorIds",
      selectedIds.filter((id) => id !== instructorId),
      { shouldDirty: true }
    );
    if (primaryId === instructorId) {
      setValue("primaryInstructorId", undefined, { shouldDirty: true });
    }
  };

  const handleMarkPrimary = (instructorId: string) => {
    setValue("primaryInstructorId", instructorId, { shouldDirty: true });
  };

  const selectOptions = MOCK_INSTRUCTORS.map((i) => ({
    value: i.id,
    label: i.name,
  }));

  return (
    <div className="flex flex-1 flex-col gap-5">
      <FromGroup label="Select Instructors">
        <SelectField
          name="instructorSelect"
          options={selectOptions}
          placeholder="Select instructors"
          value={selectValue}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
            const id = e.target.value;
            if (id) handleAddInstructor(id);
          }}
          className="h-9"
        />
      </FromGroup>
      <div className="flex flex-wrap gap-2">
        {selectedInstructors.map((instructor) => (
          <InstructorChip
            key={instructor.id}
            id={instructor.id}
            name={instructor.name}
            role={instructor.role}
            avatarUrl={instructor.avatarUrl}
            isPrimary={primaryId === instructor.id}
            onMarkPrimary={() => handleMarkPrimary(instructor.id)}
            onRemove={() => handleRemove(instructor.id)}
          />
        ))}
      </div>
    </div>
  );
}
