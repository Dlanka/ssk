import type { ModuleItem } from "./types";

export const dummyModules: ModuleItem[] = [
  {
    id: "mod-1",
    order: 1,
    title: "Introduction to AI",
    isExpanded: true,
    children: [
      {
        id: "mod-1-lesson-1",
        type: "lesson",
        order: 1,
        title: "What is Artificial Intelligent",
        contentType: "video",
      },
      {
        id: "mod-1-lesson-2",
        type: "lesson",
        order: 2,
        title: "Has AI been around for the..",
        contentType: "text",
      },
      {
        id: "mod-1-quiz-1",
        type: "quiz",
        order: 3,
        title: "Module Quiz : 01",
        isPlaceholder: true,
      },
    ],
  },
  {
    id: "mod-2",
    order: 2,
    title: "Introduction to AI",
    isExpanded: true,
    children: [
      {
        id: "mod-2-lesson-1",
        type: "lesson",
        order: 1,
        title: "What is Artificial Intelligent",
        contentType: "video",
      },
      {
        id: "mod-2-lesson-2",
        type: "lesson",
        order: 2,
        title: "Has AI been around for the..",
        contentType: "audio",
      },
    ],
  },
  {
    id: "mod-3",
    order: 3,
    title: "Introduction to AI",
    isExpanded: false,
    children: [],
  },
  {
    id: "mod-4",
    order: 4,
    title: "Introduction to AI",
    isExpanded: false,
    children: [],
  },
];
