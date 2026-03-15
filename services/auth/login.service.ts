import { clientAxios } from "@/lib/clientAxios";
import { getDeviceInfo } from "@/utils/device-info";
import { LoginRequest } from "@/types/login";
import { LoginFormData } from "@/schemas/login.schema";
import { AuthUser } from "@/types/user";

/**
 * Service class for authentication-related API calls
 */
export class LoginService {
  /**
   * Performs user login with device information
   * @param data - Login form data (email and password)
   * @returns Promise with login response data
   */
  static async login(data: LoginFormData) {
    const { ip, deviceId, loginDevice, userLocation } = await getDeviceInfo();

    const response = await clientAxios.post("/api/auth/login", {
      email: data.email,
      password: data.password,
      ip,
      deviceId,
      loginDevice,
      userLocation,
    } as LoginRequest);

    return response.data;
  }

  static async me(): Promise<AuthUser> {
    const response = await clientAxios.get<{
      success: boolean;
      data: AuthUser;
    }>("/api/auth/me");
    // return response.data.data;
    return {
      ...response.data.data,
      roles: [1, 2],
      permissions: [],
    };
  }
}
