"use client";

import type { ModuleQuizItem } from "./types";
import { Badge, IconButton } from "@/components/ui";
import { useCreateQuizModalStore } from "@/stores/create-quiz-modal.store";

interface QuizRowProps {
  item: ModuleQuizItem;
  /** For future DnD: attach ref and drag handlers here */
  dragHandleProps?: Record<string, unknown>;
}

export function QuizRow({ item, dragHandleProps }: QuizRowProps) {
  const isPlaceholder = item.isPlaceholder === true;
  const openQuizModal = useCreateQuizModalStore((s) => s.open);

  return (
    <div
      className="flex h-12 min-h-12 items-center justify-between overflow-hidden rounded-b-lg bg-error-200 px-2 py-4"
      data-draggable="quiz"
      data-item-id={item.id}
    >
      <div className="flex flex-1 items-center justify-between px-4">
        <div className="flex items-center gap-2" {...dragHandleProps}>
          <p className="text-sm font-normal leading-5 text-black">
            {item.title}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Badge tone="error">Module Quiz</Badge>
          {isPlaceholder && (
            <IconButton
              name="plus-circle"
              label="Add Quiz"
              labelText="Add Quiz"
              tone="primary"
              onClick={() => openQuizModal("ModuleQuiz")}
            />
          )}
          <div className="flex items-center gap-4">
            <IconButton name="eye" label="View" tone="primary" />
            <IconButton name="trash" label="Delete" tone="primary" size="sm" />
          </div>
        </div>
      </div>
    </div>
  );
}
