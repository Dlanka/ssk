import { api } from "@/lib/axios";
import { successResponse } from "@/utils/response";

export async function POST(req: Request) {
  const { refreshToken, deviceId } = await req.json();

  const response = await api.post("/api/auth/refresh", {
    refreshToken,
    deviceId,
  });

  return successResponse(response.data);
}
