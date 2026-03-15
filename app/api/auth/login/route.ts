import { api } from "@/lib/axios";

import { LoginRequest } from "@/types/login";
import { errorResponse, successResponse } from "@/utils/response";

export async function POST(req: Request) {
  try {
    const body: LoginRequest = await req.json();

    const response = await api.post("/api/auth/users/login", body);

    const data = response.data;

    if (data.state > 0) {
      throw new Error(data.message || "Login failed");
    }

    const res = successResponse(data);

    const cookiesOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
    } as const;

    res.cookies.set("deviceId", body.deviceId, cookiesOptions);
    res.cookies.set("userId", data.userId.toString(), cookiesOptions);
    res.cookies.set("accessToken", data.accessToken, cookiesOptions);
    res.cookies.set("refreshToken", data.refreshToken, cookiesOptions);

    return res;
  } catch (error) {
    return errorResponse(error);
  }
}
