import { clientAxios } from "@/lib/clientAxios";
import { User } from "@/types/user";

export class UserService {
  static async getUser(): Promise<User> {
    const response = await clientAxios.get<{ success: boolean; data: User }>(
      `/api/user`
    );

    if (!response.data.success || !response.data.data) {
      throw new Error("Failed to fetch user");
    }

    return response.data.data;
  }
}
