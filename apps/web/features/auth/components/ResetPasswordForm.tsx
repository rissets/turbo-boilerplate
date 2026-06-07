"use client";

import { useForm } from "react-hook-form";
import { useSearchParams } from "next/navigation";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/shared/api/client";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";

import { type ResetPasswordInput, resetPasswordSchema } from "../schemas/auth.schema";
import { authService } from "../services/auth.service";

import { AuthShell } from "./AuthShell";

export function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const form = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      newPassword: "",
      token: searchParams.get("token") ?? "",
      uid: searchParams.get("uid") ?? ""
    }
  });
  const mutation = useMutation({
    mutationFn: authService.resetPassword,
    onError: (error) => toast.error(getErrorMessage(error)),
    onSuccess: (data) => toast.success(data.message)
  });

  return (
    <AuthShell description="Masukkan password baru untuk akun Anda." title="Reset password">
      <form className="space-y-5" onSubmit={form.handleSubmit((values) => mutation.mutate(values))}>
        <input type="hidden" {...form.register("uid")} />
        <input type="hidden" {...form.register("token")} />
        <div className="space-y-2">
          <Label htmlFor="newPassword">Password baru</Label>
          <Input id="newPassword" type="password" {...form.register("newPassword")} />
        </div>
        <Button className="w-full" disabled={mutation.isPending} type="submit">
          Reset password
        </Button>
      </form>
    </AuthShell>
  );
}