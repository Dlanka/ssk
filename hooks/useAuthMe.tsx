"use client";

import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { AuthUser } from "@/types/user";
import { LoginService } from "@/services/auth/login.service";

/**
 * Hook to get authenticated user
 */
export function useAuthMe(): UseQueryResult<AuthUser, Error> {
  return useQuery({
    queryKey: ["auth", "me"],
    queryFn: () => LoginService.me(),
    staleTime: 0,
    gcTime: 0,
  });
}
