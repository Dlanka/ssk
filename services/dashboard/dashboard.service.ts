import { clientAxios } from "@/lib/clientAxios";
import { DashboardResponse } from "@/types/dashboard";

/**
 * Service class for dashboard-related API calls
 */
export class DashboardService {
  /**
   * Get dashboard
   * @returns Promise with dashboard
   */
  static async getDashboard(): Promise<DashboardResponse> {
    const response = await clientAxios.get<{
      success: boolean;
      data: DashboardResponse;
    }>("/api/dashboard");

    if (!response.data.success || !response.data.data) {
      throw new Error("Failed to fetch dashboard");
    }
    return response.data.data;
  }
}
