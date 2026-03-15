"use client";

import type { LessonItem } from "./types";
import { Badge, IconButton } from "@/components/ui";

interface LessonRowProps {
  item: LessonItem;
  /** When true, no border-b and rounded-b-lg (last row in module) */
  isLast?: boolean;
  /** For future DnD: attach ref and drag handlers here */
  dragHandleProps?: Record<string, unknown>;
}

const contentTypeToBadgeTone: Record<
  LessonItem["contentType"],
  "info" | "warning" | "success"
> = {
  video: "info",
  text: "warning",
  audio: "success",
};

export function LessonRow({ item, isLast, dragHandleProps }: LessonRowProps) {
  const badgeTone = contentTypeToBadgeTone[item.contentType];

  return (
    <div
      className={`flex h-12 min-h-12 items-center justify-between overflow-hidden bg-white px-2 pr-4 py-4 ${
        !isLast ? "border-b border-neutral-300" : "rounded-b-lg"
      }`}
      data-draggable="lesson"
      data-item-id={item.id}
    >
      <div className="flex flex-1 items-center justify-between gap-2 px-2">
        <div className="flex items-center gap-2" {...dragHandleProps}>
          <IconButton
            name="grip-vertical"
            label="Drag to reorder"
            tone="primary"
            className="cursor-grab touch-none"
          />
          <p className="text-sm font-normal leading-5 text-primary-950">
            <span>Lesson {String(item.order).padStart(2, "0")} : </span>
            <span>{item.title}</span>
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Badge tone={badgeTone}>
            {item.contentType.charAt(0).toUpperCase() +
              item.contentType.slice(1)}
          </Badge>
          <div className="flex items-center gap-4">
            <IconButton name="eye" label="View" tone="primary" />
            <IconButton name="pencil" label="Edit" tone="primary" size="sm" />
            <IconButton name="trash" label="Delete" tone="primary" size="sm" />
          </div>
        </div>
      </div>
    </div>
  );
}
