import { create } from "zustand";
import { LearnerProfile } from "@/types/learner";

type LearnerProfileState = {
  profile: LearnerProfile | null;
  setProfile: (profile: LearnerProfile) => void;
  clearProfile: () => void;
};

export const useLearnerProfileStore = create<LearnerProfileState>((set) => ({
  profile: null,
  setProfile: (profile) => {
    set({ profile });
  },
  clearProfile: () => set({ profile: null }),
}));
