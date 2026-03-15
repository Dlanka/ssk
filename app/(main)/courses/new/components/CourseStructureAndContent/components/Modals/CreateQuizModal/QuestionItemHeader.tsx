"use client";

import React from "react";
import Icon from "@/components/ui/Icon";
import { Badge } from "@/components/ui";
import { cn } from "tailwind-variants";
import type { QuestionTypeValue } from "../../../../../schemas/create-quiz.schema";
import { QUESTION_TYPE_OPTIONS } from "../../../../../schemas/create-quiz.schema";

interface QuestionItemHeaderProps {
  index: number;
  title: string;
  type: QuestionTypeValue;
  isExpanded: boolean;
  onToggle: () => void;
  onRemove: () => void;
  className?: string;
}

const typeLabel = (value: QuestionTypeValue): string => {
  const option = QUESTION_TYPE_OPTIONS.find((o) => o.value === value);
  return option?.label ?? value;
};

export function QuestionItemHeader({
  index,
  title,
  type,
  isExpanded,
  onToggle,
  onRemove,
  className,
}: QuestionItemHeaderProps) {
  const displayTitle = title.trim() || "Untitled question";
  const truncatedTitle =
    displayTitle.length > 55 ? `${displayTitle.slice(0, 52)}...` : displayTitle;

  return (
    <div
      className={cn(
        "flex items-center justify-between w-full px-4 py-2 rounded-t bg-slate-50 border border-primary-200",
        !isExpanded && "rounded-b",
        className
      )}
    >
      <div className="flex items-center gap-2 min-w-0 flex-1">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isExpanded}
          className="flex items-center justify-center w-6 h-6 shrink-0 text-primary-950"
        >
          <Icon
            name="chevron-down"
            size={20}
            className={isExpanded ? "" : "-rotate-90"}
          />
        </button>
        <span className="text-sm font-semibold text-primary-950 shrink-0">
          {String(index).padStart(2, "0")}
        </span>
        <span
          className="text-sm text-primary-950 truncate"
          title={displayTitle}
        >
          {truncatedTitle}
        </span>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <div className="text-sm font-medium text-black bg-primary-200 px-2 py-1 rounded">
          {typeLabel(type)}
        </div>
        <button
          type="button"
          onClick={onRemove}
          aria-label="Remove question"
          className="flex items-center justify-center w-4 h-4 rounded text-primary-950 hover:bg-neutral-200"
        >
          <Icon name="x" size={16} />
        </button>
      </div>
    </div>
  );
}
