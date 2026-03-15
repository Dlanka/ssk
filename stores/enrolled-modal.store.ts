import { create } from "zustand";

type OnStartLearningCallback = () => void;

type EnrolledModalState = {
  isOpen: boolean;
  courseTitle: string | null;
  onStartLearning: OnStartLearningCallback | null;
  open: (
    courseTitle?: string,
    onStartLearning?: OnStartLearningCallback
  ) => void;
  close: () => void;
};

export const useEnrolledModalStore = create<EnrolledModalState>((set) => ({
  isOpen: false,
  courseTitle: null,
  onStartLearning: null,
  open: (courseTitle, onStartLearning) =>
    set({
      isOpen: true,
      courseTitle: courseTitle ?? null,
      onStartLearning: onStartLearning ?? null,
    }),
  close: () => set({ isOpen: false, courseTitle: null, onStartLearning: null }),
}));
