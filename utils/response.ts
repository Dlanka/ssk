import { AxiosError } from "axios";
import { NextResponse } from "next/server";
import { getErrorMessage } from "@/utils/error-handler";

/**
 * Creates a standardized success response for API routes
 * @param data - Optional data to include in the response
 * @param status - Optional HTTP status code (defaults to 200)
 * @returns A NextResponse with standardized success format
 */
export function successResponse<T = unknown>(
  data?: T,
  status: number = 200
): NextResponse {
  return NextResponse.json(
    { success: true, ...(data !== undefined && { data }) },
    { status }
  );
}

/**
 * Creates a standardized error response for API routes
 * @param error - The error object (AxiosError, Error, or unknown)
 * @param defaultStatus - Optional default HTTP status code (defaults to 500)
 * @param defaultMessage - Optional default message if error cannot be parsed
 * @returns A NextResponse with standardized error format
 */
export function errorResponse(
  error: unknown,
  defaultStatus: number = 500,
  defaultMessage?: string
): NextResponse {
  const errorMessage = getErrorMessage(error, defaultMessage);

  // Extract status code from AxiosError if available
  let statusCode = defaultStatus;
  if (error instanceof AxiosError && error.response?.status) {
    statusCode = error.response.status;
  }

  return NextResponse.json(
    { success: false, error: errorMessage },
    { status: statusCode }
  );
}
