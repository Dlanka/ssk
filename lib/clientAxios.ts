import axios, { AxiosError } from "axios";

export const clientAxios = axios.create({
  withCredentials: true, // 🔥 IMPORTANT
});

// Client-side response interceptor to handle 401 errors and redirect to login
clientAxios.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    // Only handle redirects in browser environment
    if (typeof window !== "undefined") {
      const status = error.response?.status;

      // If we get a 401 (Unauthorized), redirect to login
      if (status === 401) {
        const currentPath = window.location.pathname;
        const loginUrl = `/login${
          currentPath !== "/login"
            ? `?redirect=${encodeURIComponent(currentPath)}`
            : ""
        }`;
        window.location.href = loginUrl;
        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  }
);
