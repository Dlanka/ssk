import { api } from "@/lib/axios";
import { saveStepRequest, saveStepResponse } from "@/types/onboarding";
import { errorResponse, successResponse } from "@/utils/response";

export async function POST(request: Request) {
  const body: saveStepRequest = await request.json();

  try {
    const response = await api.post<saveStepResponse>(
      "/api/onboarding/step",
      body
    );
    return successResponse(response.data);
  } catch (error) {
    return errorResponse(error);
  }
}
