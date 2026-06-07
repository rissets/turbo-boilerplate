"use client";

import { useRouter } from "next/navigation";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/shared/api/client";
import { tokenStorage } from "@/shared/api/token-storage";

import { authService } from "../services/auth.service";

export function useLogin() {
  const router = useRouter();

  return useMutation({
    mutationFn: authService.login,
    onError: (error) => toast.error(getErrorMessage(error)),
    onSuccess: (data) => {
      tokenStorage.setTokens(data.tokens);
      toast.success("Login berhasil");
      router.push("/dashboard");
    }
  });
}

export function useRegister() {
  const router = useRouter();

  return useMutation({
    mutationFn: authService.register,
    onError: (error) => toast.error(getErrorMessage(error)),
    onSuccess: (data) => {
      tokenStorage.setTokens(data.tokens);
      toast.success("Registrasi berhasil");
      router.push("/dashboard");
    }
  });
}

export function useLogout() {
  const router = useRouter();

  return useMutation({
    mutationFn: () => authService.logout(tokenStorage.getRefreshToken()),
    onSettled: () => {
      tokenStorage.clearTokens();
      router.push("/login");
    }
  });
}