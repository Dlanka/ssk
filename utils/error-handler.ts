import { AxiosError } from "axios";

/**
 * Extracts a user-friendly error message from various error types
 * @param error - The error object (AxiosError, Error, or unknown)
 * @param defaultMessage - Optional default message if error cannot be parsed
 * @returns A user-friendly error message string
 */
export function getErrorMessage(
  error: unknown,
  defaultMessage: string = "An unexpected error occurred. Please try again."
): string {
  // Handle axios errors
  if (error instanceof AxiosError) {
    if (error.response) {
      const errorData = error.response.data;

      return (
        errorData?.error ||
        errorData?.message ||
        `Request failed: ${error.response.status}`
      );
    } else if (error.request) {
      return "Unable to connect to the server. Please check your internet connection.";
    } else {
      return error.message || defaultMessage;
    }
  }

  // Handle standard Error instances
  if (error instanceof Error) {
    return error.message;
  }

  // Fallback to default message
  return defaultMessage;
}
