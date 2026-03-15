"use client";

import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { UserService } from "@/services/user/user.service";
import { User } from "@/types/user";

/**
 * Hook to get current user
 */
export function useCurrentUser(): UseQueryResult<User, Error> {
  return useQuery({
    queryKey: ["user", "me"],
    queryFn: () => UserService.getUser(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
