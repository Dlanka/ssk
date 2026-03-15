import { create } from "zustand";
import { AuthUser } from "@/types/user";

type AuthState = {
  user: AuthUser | null;
  setUser: (user: AuthUser) => void;
  clearUser: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  setUser: (user: AuthUser) => set({ user }),
  clearUser: () => set({ user: null }),
}));
