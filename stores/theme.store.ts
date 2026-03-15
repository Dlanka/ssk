import { create } from "zustand";
import { persist } from "zustand/middleware";

type ThemeStore = {
  theme: "light" | "dark" | "system";
  toggle: () => void;
};

export const useThemeStore = create(
  persist<ThemeStore>(
    (set) => ({
      theme: "system",
      toggle: () => set((state) => ({ theme: state.theme })),
    }),
    {
      name: "theme-storage",
    }
  )
);
