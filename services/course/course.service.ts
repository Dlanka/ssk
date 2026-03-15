import { clientAxios } from "@/lib/clientAxios";
import type { CourseApiResponse } from "@/types/course";

/**
 * Service class for course-related API calls
 */
export class CourseService {
  /**
   * Get course by id
   * @param id - Course id
   * @returns Promise with course detail
   */
  static async getCourseById(id: string): Promise<CourseApiResponse> {
    const response = await clientAxios.get<{
      success: boolean;
      data: CourseApiResponse;
    }>(`/api/course/${id}`);

    if (!response.data.success || !response.data.data) {
      throw new Error("Failed to fetch course");
    }

    return response.data.data;
  }
}
