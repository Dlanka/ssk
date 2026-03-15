import { useQueries } from "@tanstack/react-query";
import { DashboardResponse } from "@/types/dashboard";
import { DashboardService } from "@/services/dashboard/dashboard.service";
import { LearnerService } from "@/services/Learner/learner.service";
import { LearnerArchetypeProfile } from "@/types/learner";

export interface UseDashboardResult {
  dashboard: DashboardResponse | undefined;
  archetypeProfile: LearnerArchetypeProfile | undefined;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
}

/**
 * Hook to fetch dashboard data and learner archetype profile in parallel
 * @returns Combined result with dashboard data, archetype profile, and loading/error states
 */
export function useDashboard(): UseDashboardResult {
  const results = useQueries({
    queries: [
      {
        queryKey: ["dashboard"],
        queryFn: () => DashboardService.getDashboard(),
      },
      {
        queryKey: ["dashboard/archetype/profile"],
        queryFn: () => LearnerService.getArchetypeProfile(),
        staleTime: 5 * 60 * 1000, // 5 minutes
      },
    ],
  });

  const [dashboardQuery, archetypeQuery] = results;

  return {
    dashboard: dashboardQuery.data,
    archetypeProfile: archetypeQuery.data,
    isLoading: dashboardQuery.isLoading || archetypeQuery.isLoading,
    isError: dashboardQuery.isError || archetypeQuery.isError,
    error: dashboardQuery.error || archetypeQuery.error || null,
  };
}
