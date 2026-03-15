import { clientAxios } from "@/lib/clientAxios";
import { LearnerArchetypeProfile } from "@/types/learner";

/**
 * Service class for authentication-related API calls
 */
export class LearnerService {
  /**
   * Get learner archetype profile
   * @returns Promise with learner archetype profile
   */
  static async getArchetypeProfile(): Promise<LearnerArchetypeProfile> {
    const response = await clientAxios.get<{
      success: boolean;
      data: LearnerArchetypeProfile;
    }>("/api/learner/archetype/profile");

    if (!response.data.success || !response.data.data) {
      throw new Error("Failed to fetch learner archetype profile");
    }
    return response.data.data;
  }
}
