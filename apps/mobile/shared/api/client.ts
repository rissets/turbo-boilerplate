import { create, isAxiosError } from "axios";

import { tokenStorage } from "@/shared/api/token-storage";

const defaultApiUrl = "http://localhost:8000";
const apiUrl = process.env.EXPO_PUBLIC_API_URL ?? defaultApiUrl;

export const apiClient = create({
  baseURL: apiUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use(async (config) => {
  const token = await tokenStorage.getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export function getErrorMessage(error: unknown) {
  if (isAxiosError(error)) {
    const data = error.response?.data as { message?: string; detail?: string } | undefined;
    return data?.message ?? data?.detail ?? error.message;
  }

  return error instanceof Error ? error.message : "Unexpected error";
}
