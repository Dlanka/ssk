import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AppState {
  hydrated: boolean;
  setHydrated: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      hydrated: false,
      setHydrated: () => set({ hydrated: true }),
    }),
    {
      name: "app-store",
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    }
  )
);
