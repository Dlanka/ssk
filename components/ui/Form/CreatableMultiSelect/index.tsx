"use client";

import React from "react";
import CreatableSelect from "react-select/creatable";

export type CreatableMultiSelectOption = { readonly label: string; readonly value: string };

function toOptions(values: string[]): CreatableMultiSelectOption[] {
  return (values ?? []).map((v) => ({ label: v, value: v }));
}

export interface CreatableMultiSelectProps {
  /** Current value as array of strings */
  value?: string[];
  /** Called when selection changes */
  onChange?: (value: string[]) => void;
  onBlur?: () => void;
  placeholder?: string;
  disabled?: boolean;
  /** Optional predefined options (e.g. for suggestions). Omit or pass [] for create-only. */
  options?: CreatableMultiSelectOption[] | string[];
  /** Position for newly created option: "first" | "last" */
  createOptionPosition?: "first" | "last";
  className?: string;
  "aria-invalid"?: boolean;
  "aria-label"?: string;
}

const controlStyles = {
  control: (base: Record<string, unknown>, state: { isFocused: boolean }) => ({
    ...base,
    minHeight: 48,
    borderColor: state.isFocused ? "#6366f1" : "#e5e7eb",
    "&:hover": {
      borderColor: state.isFocused ? "#6366f1" : "#d1d5db",
    },
  }),
};

export default function CreatableMultiSelect({
  value = [],
  onChange,
  onBlur,
  placeholder = "Type and press Enter",
  disabled = false,
  options = [],
  createOptionPosition = "first",
  className,
  "aria-invalid": ariaInvalid,
  "aria-label": ariaLabel,
}: CreatableMultiSelectProps) {
  const normalizedOptions: CreatableMultiSelectOption[] = React.useMemo(() => {
    if (!options.length) return [];
    return options.map((opt) =>
      typeof opt === "string" ? { label: opt, value: opt } : opt
    );
  }, [options]);

  return (
    <CreatableSelect<CreatableMultiSelectOption, true>
      isMulti
      value={toOptions(value)}
      onChange={(selected) =>
        onChange?.(selected ? selected.map((o) => o.value) : [])
      }
      onBlur={onBlur}
      placeholder={placeholder}
      disabled={disabled}
      options={normalizedOptions}
      createOptionPosition={createOptionPosition}
      aria-invalid={ariaInvalid}
      aria-label={ariaLabel}
      className={className}
      styles={controlStyles}
    />
  );
}
