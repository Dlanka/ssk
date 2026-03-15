import { cookies } from "next/headers";

/**
 * Creates headers object with Authorization Bearer token if accessToken exists
 * @param additionalHeaders - Optional additional headers to merge
 * @returns Headers object with Authorization header if token exists
 */
export async function getAuthHeaders(
  additionalHeaders?: Record<string, string>
): Promise<Record<string, string>> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;

  const headers: Record<string, string> = {
    ...additionalHeaders,
  };

  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  return headers;
}

/**
 * Creates axios config object with Authorization Bearer token if accessToken exists
 * Useful for axios requests that need token in headers
 * @param additionalHeaders - Optional additional headers to merge
 * @returns Axios config object with headers
 */
export async function getAuthConfig(
  additionalHeaders?: Record<string, string>
): Promise<{ headers: Record<string, string> }> {
  const headers = await getAuthHeaders(additionalHeaders);
  return { headers };
}
