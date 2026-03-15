"use client";

import React, { useCallback, useState } from "react";
import Select, { type GroupBase } from "react-select";
import { tv, VariantProps } from "@/utils/tv";
import { formField } from "./form-field.tv";
import Icon from "@/components/ui/Icon";

const selectWrapper = tv({
  base: "relative w-full",
});

const select = tv({
  extend: formField,
  base: "pr-10 appearance-none cursor-pointer",
});

// Styles for react-select to match existing form field look
const reactSelectStyles = (isMulti?: boolean) => ({
  control: (base: Record<string, unknown>) => ({
    ...base,
    minHeight: "36px",
    ...(isMulti ? {} : { maxHeight: "36px" }),
    borderColor: "var(--color-neutral-variant-200, #e5e7eb)",
    borderRadius: "0.25rem",
    "&:focus-within": {
      borderColor: "var(--color-primary-500, #1f8fe8)",
      outline: "none",
      boxShadow: "0 0 0 1px var(--color-primary-500, #1f8fe8)",
    },
  }),
  valueContainer: (base: Record<string, unknown>) => ({
    ...base,
    paddingLeft: isMulti ? "0.75rem" : "1rem",
    paddingRight: "0.5rem",
    ...(isMulti ? { minHeight: "34px" } : {}),
  }),
  indicatorSeparator: () => ({ display: "none" }),
  dropdownIndicator: (base: Record<string, unknown>) => ({
    ...base,
    paddingRight: "0.75rem",
    color: "var(--color-neutral-500, #6b7280)",
  }),
  placeholder: (base: Record<string, unknown>) => ({
    ...base,
    color: "var(--color-neutral-variant-300, #9ca3af)",
  }),
  menu: (base: Record<string, unknown>) => ({
    ...base,
    zIndex: 9999,
  }),
  menuPortal: (base: Record<string, unknown>) => ({
    ...base,
    zIndex: 9999,
  }),
});

type SelectVariant = VariantProps<typeof select>;

export interface SelectFieldOption {
  value: string;
  label: string;
}

interface SelectFieldProps
  extends SelectVariant,
    Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "className" | "ref" | "value" | "onChange"> {
  className?: string;
  ref?: React.Ref<HTMLSelectElement | HTMLInputElement | null>;
  /** When provided, uses react-select. When only children is provided, uses native select. */
  options?: SelectFieldOption[];
  /** When provided (and no options), uses native <select> with these options. Existing code using <option> children keeps working. */
  children?: React.ReactNode;
  /** Placeholder when using react-select (options provided). */
  placeholder?: string;
  /** When true with options, uses react-select multi select. Value and onChange must be string[] then. */
  isMulti?: boolean;
  /** Single: string. Multi: string[]. Only used when options are provided. */
  value?: string | string[];
  /** Single: receives synthetic change event. Multi: receives (value: string[]) => void. */
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void | ((value: string[]) => void);
}

const SelectField = ({
  className,
  options,
  children,
  placeholder = "Select...",
  isMulti = false,
  value: controlledValue,
  onChange: registerOnChange,
  ...restProps
}: SelectFieldProps) => {
  const {
    ref: registerRef,
    name,
    onBlur: registerOnBlur,
    defaultValue,
    disabled,
    id,
    "aria-invalid": ariaInvalid,
    ...rest
  } = restProps;

  const isControlled = controlledValue !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = useState<string | string[]>(
    () => (defaultValue as string | string[]) ?? (isMulti ? [] : "")
  );
  const currentValue = isControlled ? controlledValue : uncontrolledValue;

  const handleChangeSingle = useCallback(
    (option: SelectFieldOption | null) => {
      const next = option?.value ?? "";
      if (!isControlled) setUncontrolledValue(next);
      const synthetic = { target: { value: next, name: name ?? "" } } as React.ChangeEvent<HTMLSelectElement>;
      (registerOnChange as (e: React.ChangeEvent<HTMLSelectElement>) => void)?.(synthetic);
    },
    [isControlled, name, registerOnChange]
  );

  const handleChangeMulti = useCallback(
    (selected: readonly SelectFieldOption[] | null) => {
      const next = selected ? selected.map((o) => o.value) : [];
      if (!isControlled) setUncontrolledValue(next);
      const onMulti = registerOnChange as unknown as ((value: string[]) => void) | undefined;
      onMulti?.(next);
    },
    [isControlled, registerOnChange]
  );

  const handleBlur = useCallback(() => {
    registerOnBlur?.({ target: { name: name ?? "" } } as React.FocusEvent<HTMLSelectElement>);
  }, [name, registerOnBlur]);

  // Use native <select> when children (option elements) are provided – keeps existing usages working
  if (children != null && (options == null || options.length === 0)) {
    return (
      <div className={selectWrapper()}>
        <select
          className={select({ className })}
          name={name}
          ref={registerRef as React.Ref<HTMLSelectElement>}
          onChange={registerOnChange as (e: React.ChangeEvent<HTMLSelectElement>) => void}
          onBlur={registerOnBlur}
          disabled={disabled}
          aria-invalid={ariaInvalid}
          {...rest}
        >
          {children}
        </select>
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500">
          <Icon name="chevron-down" size={20} strokeWidth={2} />
        </span>
      </div>
    );
  }

  // Use react-select when options are provided
  if (options != null && options.length >= 0) {
    if (isMulti) {
      const currentArray = (Array.isArray(currentValue) ? currentValue : []) as string[];
      const selectedOptions = currentArray
        .map((v) => options.find((o) => o.value === v))
        .filter((o): o is SelectFieldOption => o != null);

      return (
        <div className={selectWrapper()}>
          <Select<SelectFieldOption, true, GroupBase<SelectFieldOption>>
            inputId={id}
            isMulti
            options={options}
            value={selectedOptions}
            onChange={handleChangeMulti}
            onBlur={handleBlur}
            isDisabled={disabled}
            placeholder={placeholder}
            className={className}
            styles={reactSelectStyles(true)}
            aria-invalid={ariaInvalid}
            menuPortalTarget={typeof document !== "undefined" ? document.body : undefined}
            menuPosition="fixed"
          />
        </div>
      );
    }

    const currentSingle = (Array.isArray(currentValue) ? currentValue[0] : currentValue) as string;
    const selectedOption = options.find((o) => o.value === currentSingle) ?? null;

    return (
      <div className={selectWrapper()}>
        <input
          type="hidden"
          ref={registerRef as React.Ref<HTMLInputElement>}
          name={name}
          value={currentSingle}
          readOnly
          tabIndex={-1}
          aria-hidden
        />
        <Select<SelectFieldOption, false, GroupBase<SelectFieldOption>>
          inputId={id}
          options={options}
          value={selectedOption}
          onChange={handleChangeSingle}
          onBlur={handleBlur}
          isDisabled={disabled}
          isClearable={false}
          placeholder={placeholder}
          className={className}
          styles={reactSelectStyles(false)}
          aria-invalid={ariaInvalid}
          menuPortalTarget={typeof document !== "undefined" ? document.body : undefined}
          menuPosition="fixed"
        />
      </div>
    );
  }

  // Fallback: native select (no options and no children)
  return (
    <div className={selectWrapper()}>
      <select
        className={select({ className })}
        name={name}
        ref={registerRef as React.Ref<HTMLSelectElement>}
        onChange={registerOnChange}
        onBlur={registerOnBlur}
        disabled={disabled}
        aria-invalid={ariaInvalid}
        {...rest}
      />
    </div>
  );
};

export default SelectField;
