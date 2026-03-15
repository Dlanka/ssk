import { api } from "@/lib/axios";
import { errorResponse, successResponse } from "@/utils/response";

export async function GET() {
  try {
    const response = await api.get("/api/auth/me");
    return successResponse(response.data);
  } catch (error) {
    return errorResponse(error);
  }
}
