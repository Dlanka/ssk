"use client";

import { useState } from "react";
import Icon from "@/components/ui/Icon";
import type { ModuleItem as ModuleItemType, ModuleChildItem } from "./types";
import { IconButton } from "@/components/ui";
import { LessonRow } from "./LessonRow";
import { QuizRow } from "./QuizRow";
import { useCreateLessonModalStore } from "@/stores/create-lesson-modal.store";

interface ModuleItemProps {
  module: ModuleItemType;
  /** For future DnD: attach ref and drag handlers to the module wrapper */
  dragHandleProps?: Record<string, unknown>;
}

function isLesson(
  child: ModuleChildItem
): child is Extract<ModuleChildItem, { type: "lesson" }> {
  return child.type === "lesson";
}

function isQuiz(
  child: ModuleChildItem
): child is Extract<ModuleChildItem, { type: "quiz" }> {
  return child.type === "quiz";
}

export function ModuleItem({
  module: initialModule,
  dragHandleProps,
}: ModuleItemProps) {
  const [isExpanded, setIsExpanded] = useState(initialModule.isExpanded);
  const openCreateLessonModal = useCreateLessonModalStore((s) => s.open);
  const children = initialModule.children;
  const hasChildren = children.length > 0;
  const lastIndex = children.length - 1;

  return (
    <div
      className="flex w-full flex-col gap-0 overflow-hidden rounded-lg border border-primary-200 shadow-[0px_1px_0px_0px_rgba(0,0,0,0.05)]"
      data-draggable="module"
      data-module-id={initialModule.id}
    >
      {/* Module header row */}
      <div className="flex min-h-16 flex-1 items-center justify-between overflow-hidden rounded-t-lg bg-primary-50 px-2 py-4">
        <div
          className="flex flex-1 items-center justify-between px-4"
          {...dragHandleProps}
        >
          <div className="flex items-center gap-4">
            <span
              className="shrink-0 cursor-grab touch-none text-primary-500"
              aria-hidden
            >
              <Icon name="grip-vertical" size={24} strokeWidth={1.5} />
            </span>
            <button
              type="button"
              className="shrink-0 text-primary-950 hover:opacity-80"
              onClick={() => hasChildren && setIsExpanded((e) => !e)}
              aria-expanded={isExpanded}
              aria-label={isExpanded ? "Collapse module" : "Expand module"}
            >
              <Icon
                name={isExpanded ? "chevron-up" : "chevron-down"}
                size={16}
                strokeWidth={2}
              />
            </button>
            <p className="text-base font-semibold leading-6 text-primary-950">
              <span>
                Module {String(initialModule.order).padStart(2, "0")} :{" "}
              </span>
              <span>{initialModule.title}</span>
            </p>
          </div>
          <div className="flex items-center gap-7">
            <div className="flex items-center gap-6">
              <IconButton
                name="layers-plus"
                label="Create Lesson"
                labelText="Create Lesson"
                tone="primary"
                onClick={() => openCreateLessonModal(initialModule.id)}
              />
              <IconButton
                name="book-plus"
                label="Create Quiz"
                labelText="Create Quiz"
                tone="primary"
              />
            </div>
            <div className="flex items-center gap-4">
              <IconButton name="eye" label="View" tone="primary" />
              <IconButton name="pencil" label="Edit" tone="primary" size="sm" />
              <IconButton
                name="trash"
                label="Delete"
                tone="primary"
                size="sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Child rows (lessons / quiz) - only when expanded */}
      {isExpanded &&
        children.map((child, index) => {
          const isLast = index === lastIndex;
          if (isLesson(child)) {
            return <LessonRow key={child.id} item={child} isLast={isLast} />;
          }
          if (isQuiz(child)) {
            return <QuizRow key={child.id} item={child} />;
          }
          return null;
        })}
    </div>
  );
}
