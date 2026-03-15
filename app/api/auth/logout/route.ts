import { cookies } from "next/headers";
import { api } from "@/lib/axios";
import { successResponse } from "@/utils/response";

export async function POST() {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get("refreshToken")?.value;

  // Call backend logout API if refreshToken exists
  if (refreshToken) {
    try {
      await api.post("/api/auth/logout", { refreshToken });
    } catch (error) {
      console.error("Backend logout error:", error);
    }
  }

  const res = successResponse({ success: true });

  res.cookies.delete("deviceId");
  res.cookies.delete("userId");
  res.cookies.delete("refreshToken");
  res.cookies.delete("accessToken");

  return res;
}
