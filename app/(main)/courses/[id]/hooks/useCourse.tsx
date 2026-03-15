"use client";

import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { CourseApiResponse } from "@/types/course";
import { CourseService } from "@/services/course/course.service";

/**
 * Hook to get course data by id
 * @param id - Course id (from route params). Query is disabled when id is undefined.
 */
export function useCourse(
  id: string | undefined
): UseQueryResult<CourseApiResponse, Error> {
  return useQuery({
    queryKey: ["course", id],
    queryFn: () => CourseService.getCourseById(id!),
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
