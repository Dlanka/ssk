import { api } from "@/lib/axios";
import { User } from "@/types/user";
import { errorResponse, successResponse } from "@/utils/response";
import { cookies } from "next/headers";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;

    if (!userId) {
      return errorResponse("User ID is required", 401);
    }

    const response = await api.get<User>(`/api/users/profile/${userId}`);
    return successResponse(response.data);
  } catch (error) {
    return errorResponse(error);
  }
}
