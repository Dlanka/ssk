import { create } from "zustand";

type CreateLessonModalState = {
  isOpen: boolean;
  /** Module id to attach the new lesson to (optional, for future use) */
  moduleId: string | null;
  open: (moduleId?: string) => void;
  close: () => void;
};

export const useCreateLessonModalStore = create<CreateLessonModalState>(
  (set) => ({
    isOpen: false,
    moduleId: null,
    open: (moduleId) =>
      set({ isOpen: true, moduleId: moduleId ?? null }),
    close: () => set({ isOpen: false, moduleId: null }),
  })
);
