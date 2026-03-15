"use client";

import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { LearnerArchetypeProfile } from "@/types/learner";
import { LearnerService } from "@/services/Learner/learner.service";

/**
 * Hook to get learner archetype profile
 */
export function useLearnerArchetypeProfile(): UseQueryResult<
  LearnerArchetypeProfile,
  Error
> {
  return useQuery({
    queryKey: ["learner", "archetype", "profile"],
    queryFn: () => LearnerService.getArchetypeProfile(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
