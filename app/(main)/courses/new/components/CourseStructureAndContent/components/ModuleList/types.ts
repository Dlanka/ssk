/**
 * Types for ModuleList. Structure is designed for future drag-and-drop:
 * each item has a stable id for DnD keying and reordering.
 */

export type LessonContentType = "video" | "text" | "audio";

export interface LessonItem {
  id: string;
  type: "lesson";
  order: number;
  title: string;
  contentType: LessonContentType;
}

export interface ModuleQuizItem {
  id: string;
  type: "quiz";
  order: number;
  title: string;
  /** When true, shows highlighted (red) row with "Add Quiz" action */
  isPlaceholder?: boolean;
}

export type ModuleChildItem = LessonItem | ModuleQuizItem;

export interface ModuleItem {
  id: string;
  order: number;
  title: string;
  isExpanded: boolean;
  children: ModuleChildItem[];
}
