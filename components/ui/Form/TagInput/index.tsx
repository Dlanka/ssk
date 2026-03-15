"use client";

import React, { useCallback, useState, useRef } from "react";
import Icon from "@/components/ui/Icon";
import { tv } from "tailwind-variants";

const tagInputRoot = tv({
  base: [
    "w-full min-h-12 px-3 py-2 border border-neutral-variant-200 rounded bg-white",
    "flex flex-wrap items-center gap-2",
    "focus-within:border-primary-500 focus-within:outline-none",
  ].join(" "),
});

export interface TagInputProps {
  value?: string[];
  onChange?: (value: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  "aria-invalid"?: boolean;
  "aria-label"?: string;
}

export default function TagInput({
  value = [],
  onChange,
  placeholder = "Add item…",
  disabled = false,
  className,
  "aria-invalid": ariaInvalid,
  "aria-label": ariaLabel,
}: TagInputProps) {
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const tags = Array.isArray(value) ? value : [];

  const addTag = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || tags.includes(trimmed)) return;
      onChange?.([...tags, trimmed]);
      setInputValue("");
    },
    [tags, onChange]
  );

  const removeTag = useCallback(
    (index: number) => {
      const next = tags.filter((_, i) => i !== index);
      onChange?.(next);
    },
    [tags, onChange]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter" || e.key === ",") {
        e.preventDefault();
        addTag(inputValue);
      } else if (e.key === "Backspace" && !inputValue && tags.length > 0) {
        removeTag(tags.length - 1);
      }
    },
    [inputValue, addTag, removeTag, tags.length]
  );

  const handleBlur = useCallback(() => {
    if (inputValue.trim()) addTag(inputValue);
  }, [inputValue, addTag]);

  return (
    <div
      className={tagInputRoot({ className })}
      onClick={() => inputRef.current?.focus()}
      role="group"
      aria-label={ariaLabel}
      aria-invalid={ariaInvalid}
    >
      {tags.map((tag, index) => (
        <span
          key={`${tag}-${index}`}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary-100 border border-primary-300 text-primary-900 text-sm font-medium"
        >
          {tag}
          {!disabled && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                removeTag(index);
              }}
              className="p-0.5 rounded hover:bg-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
              aria-label={`Remove ${tag}`}
            >
              <Icon name="x" size={14} strokeWidth={2} />
            </button>
          )}
        </span>
      ))}
      <input
        ref={inputRef}
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={handleBlur}
        placeholder={tags.length === 0 ? placeholder : ""}
        disabled={disabled}
        className="flex-1 min-w-[120px] h-8 px-1 border-0 bg-transparent placeholder:text-neutral-variant-300 text-neutral-900 focus:outline-none focus:ring-0"
        aria-label={ariaLabel}
      />
    </div>
  );
}
