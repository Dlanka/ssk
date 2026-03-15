import { create } from "zustand";

export type QuizModalType = "CourseQuiz" | "ModuleQuiz";

type CreateQuizModalState = {
  isOpen: boolean;
  quizType: QuizModalType | null;
  open: (quizType: QuizModalType) => void;
  close: () => void;
};

export const useCreateQuizModalStore = create<CreateQuizModalState>((set) => ({
  isOpen: false,
  quizType: null,
  open: (quizType) => set({ isOpen: true, quizType }),
  close: () => set({ isOpen: false, quizType: null }),
}));
