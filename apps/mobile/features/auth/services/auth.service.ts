import { apiClient, getErrorMessage } from "@/shared/api/client";
import { tokenStorage } from "@/shared/api/token-storage";

type LoginInput = {
  email: string;
  password: string;
};

type RegisterInput = LoginInput & {
  firstName: string;
  lastName: string;
};

type User = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  isStaff: boolean;
};

type AuthResponse = {
  user: User;
  tokens: {
    access: string;
    refresh: string;
  };
};

async function persistAuthResponse(response: AuthResponse) {
  await tokenStorage.setTokens(response.tokens);
  return response;
}

export const authService = {
  async login(input: LoginInput) {
    try {
      const { data } = await apiClient.post<AuthResponse>("/api/auth/login/", input);
      return persistAuthResponse(data);
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async register(input: RegisterInput) {
    try {
      const { data } = await apiClient.post<AuthResponse>("/api/auth/register/", input);
      return persistAuthResponse(data);
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async me() {
    try {
      const { data } = await apiClient.get<User>("/api/auth/me/");
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async logout() {
    const refresh = await tokenStorage.getRefreshToken();
    await apiClient.post("/api/auth/logout/", { refresh });
    await tokenStorage.clear();
  },
};
