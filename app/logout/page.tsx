"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { clientAxios } from "@/lib/clientAxios";
import { getErrorMessage } from "@/utils/error-handler";

/**
 * Logout Page
 *
 * This page handles user logout by calling the logout API endpoint.
 * On success, redirects the user to the login page.
 * On error, displays an error toast notification.
 * Returns null as no layout is needed.
 */
export default function LogoutPage() {
  const router = useRouter();

  useEffect(() => {
    /**
     * Handles user logout by calling the logout API endpoint.
     * On success, redirects the user to the login page.
     * On error, displays an error toast notification.
     */
    const handleLogout = async () => {
      try {
        const response = await clientAxios.post("/api/auth/logout");
        if (response.status === 200) {
          // Redirect to login page on successful logout
          router.push("/login");
        }
      } catch (error) {
        // Display error message to user
        toast.error(getErrorMessage(error));
      }
    };

    handleLogout();
  }, [router]);

  return null;
}
