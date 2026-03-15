import axios, {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import { cookies } from "next/headers";
import { env } from "@/config/env";

export const api = axios.create({
  baseURL: env.apiUrl,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    "X-Tenant-Guid": env.XTenantGuid,
  },
});

// Separate axios instance for refresh token calls to avoid interceptor recursion
const refreshApi = axios.create({
  baseURL: env.apiUrl,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    "X-Tenant-Guid": env.XTenantGuid,
  },
});

// Request interceptor with bearer token logic
api.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  try {
    // Skip if Authorization header is already set (e.g., after token refresh retry)
    if (config.headers?.Authorization) {
      return config;
    }

    // Get access token from cookies
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;

    // Add Authorization header if token exists
    if (accessToken && config.headers) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
  } catch {
    // If cookies() fails (e.g., in invalid context), continue without token
    // This allows the request to proceed, and the response interceptor will handle 401s
  }

  return config;
});

// Response interceptor with refresh token logic
api.interceptors.response.use(
  (res: AxiosResponse) => res,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    // Only handle 401 errors and avoid infinite retry loops
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Get refresh token from cookies
        const cookieStore = await cookies();
        const refreshToken = cookieStore.get("refreshToken")?.value;
        const deviceId = cookieStore.get("deviceId")?.value;
        const accessToken = cookieStore.get("accessToken")?.value;

        if (!refreshToken) {
          // console.log("!Axios refreshToken: No refresh token available");

          // Clear any existing tokens
          try {
            cookieStore.delete("accessToken");
            cookieStore.delete("refreshToken");
            cookieStore.delete("deviceId");
            cookieStore.delete("userId");
          } catch {
            // Ignore cookie deletion errors
          }

          // No refresh token available - reject the error
          // The middleware (proxy.ts) will handle redirecting to login on next page navigation
          // For API routes, the client should handle 401 responses and redirect
          return Promise.reject(error);
        }

        // console.log("before calling refreshToken endpoint");
        // Call refresh endpoint using separate instance to avoid interceptor recursion
        const refreshResponse = await refreshApi.post<{
          accessToken: string;
          refreshToken?: string;
        }>(
          "/api/auth/refresh",
          {
            refreshToken,
            deviceId,
          },
          { headers: { Authorization: `Bearer ${accessToken}` } }
        );

        // console.log("refreshResponse----", refreshResponse);

        const { accessToken: newAccessToken, refreshToken: newRefreshToken } =
          refreshResponse.data;

        if (!newAccessToken) {
          throw new Error("No access token received from refresh endpoint");
        }

        // Update cookies with new tokens
        try {
          const cookieOptions = {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict" as const,
            path: "/",
          };

          cookieStore.set("accessToken", newAccessToken, cookieOptions);

          // Update refresh token if a new one is provided
          if (newRefreshToken) {
            cookieStore.set("refreshToken", newRefreshToken, cookieOptions);
          }
        } catch (cookieError) {
          // If setting cookies fails (e.g., in certain server contexts),
          // we can still retry the request with the new token
          console.warn("Failed to update cookies:", cookieError);
        }

        // Update the original request with the new access token
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        }

        // Retry the original request with the new token
        return api(originalRequest);
      } catch (refreshError) {
        // Check if this is an Axios error from the refresh endpoint
        if (refreshError instanceof AxiosError) {
          if (refreshError.response?.status === 401) {
            console.log(
              "Refresh token endpoint returned 401 - token is invalid or expired. User needs to login again."
            );
          } else {
            console.log(
              "Refresh token request failed:",
              refreshError.response?.status || "unknown status",
              refreshError.message
            );
          }
        } else {
          console.log("Refresh token error:", refreshError);
        }

        // Refresh failed - clear tokens and reject
        // This handles both invalid refresh tokens and other refresh errors
        try {
          const cookieStore = await cookies();
          cookieStore.delete("accessToken");
          cookieStore.delete("refreshToken");
        } catch {
          // Ignore cookie deletion errors
        }

        return Promise.reject(refreshError);
      }
    }

    // console.log("error----", error);

    // For non-401 errors or if retry already attempted, reject normally
    return Promise.reject(error);
  }
);
