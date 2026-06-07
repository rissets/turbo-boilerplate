import { apiClient } from "@/shared/api/client";

import type { ForgotPasswordInput, LoginInput, RegisterInput, ResetPasswordInput } from "../schemas/auth.schema";
import type { AuthResponse, User } from "../types/auth.type";

export const authService = {
  async login(input: LoginInput) {
    const { data } = await apiClient.post<AuthResponse>("/api/auth/login/", input);
    return data;
  },
  async register(input: RegisterInput) {
    const { data } = await apiClient.post<AuthResponse>("/api/auth/register/", input);
    return data;
  },
  async logout(refresh: string | null) {
    await apiClient.post("/api/auth/logout/", { refresh });
  },
  async me() {
    const { data } = await apiClient.get<User>("/api/auth/me/");
    return data;
  },
  async forgotPassword(input: ForgotPasswordInput) {
    const { data } = await apiClient.post<{ message: string }>("/api/auth/password/forgot/", input);
    return data;
  },
  async resetPassword(input: ResetPasswordInput) {
    const { data } = await apiClient.post<{ message: string }>("/api/auth/password/reset/", input);
    return data;
  },
  async googleLogin(token: string) {
    const { data } = await apiClient.post<AuthResponse>("/api/auth/social/google/", { token });
    return data;
  }
};