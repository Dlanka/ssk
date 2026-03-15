import { api } from "@/lib/axios";
import { LearnerArchetypeProfile } from "@/types/learner";
import { errorResponse, successResponse } from "@/utils/response";

export async function GET() {
  try {
    const response = await api.get<LearnerArchetypeProfile>(
      "/api/learner/archetype/profile"
    );
    return successResponse(response.data);
  } catch (error) {
    return errorResponse(error);
  }
}
