import { create } from "zustand";

type JourneyStartModalState = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
};

export const useJourneyStartModalStore = create<JourneyStartModalState>(
  (set) => ({
    isOpen: true,
    open: () => set({ isOpen: true }),
    close: () => set({ isOpen: false }),
  })
);
