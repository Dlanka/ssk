import { DashboardResponse } from "@/types/dashboard";
import { errorResponse, successResponse } from "@/utils/response";
import { api } from "@/lib/axios";

export async function GET() {
  try {
    const response = await api.get<DashboardResponse>("/api/dashboard");
    return successResponse(response.data);
  } catch (error) {
    return errorResponse(error);
  }
}
