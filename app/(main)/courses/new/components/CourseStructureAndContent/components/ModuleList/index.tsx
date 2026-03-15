"use client";

import { ModuleItem } from "./ModuleItem";
import { dummyModules } from "./dummyData";

export interface ModuleListProps {
  /** When not provided, uses dummy data so list renders by default */
  modules?: typeof dummyModules;
}

export function ModuleList({ modules = dummyModules }: ModuleListProps) {
  if (!modules.length) {
    return null;
  }

  return (
    <div className="flex flex-col gap-4 ">
      <div className="flex w-full flex-col gap-4">
        {modules.map((module) => (
          <ModuleItem key={module.id} module={module} />
        ))}
      </div>
    </div>
  );
}

export { ModuleItem } from "./ModuleItem";
export { LessonRow } from "./LessonRow";
export { QuizRow } from "./QuizRow";
export type {
  ModuleItem as ModuleItemType,
  LessonItem,
  ModuleQuizItem,
  ModuleChildItem,
} from "./types";
export { dummyModules } from "./dummyData";
