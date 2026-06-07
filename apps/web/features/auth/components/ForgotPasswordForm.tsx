"use client";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/shared/api/client";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";

import { type ForgotPasswordInput, forgotPasswordSchema } from "../schemas/auth.schema";
import { authService } from "../services/auth.service";

import { AuthShell } from "./AuthShell";

export function ForgotPasswordForm() {
  const form = useForm<ForgotPasswordInput>({ resolver: zodResolver(forgotPasswordSchema), defaultValues: { email: "" } });
  const mutation = useMutation({
    mutationFn: authService.forgotPassword,
    onError: (error) => toast.error(getErrorMessage(error)),
    onSuccess: (data) => toast.success(data.message)
  });

  return (
    <AuthShell description="Kirim instruksi reset password ke email." title="Forgot password">
      <form className="space-y-5" onSubmit={form.handleSubmit((values) => mutation.mutate(values))}>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" {...form.register("email")} />
        </div>
        <Button className="w-full" disabled={mutation.isPending} type="submit">
          Kirim email reset
        </Button>
      </form>
    </AuthShell>
  );
}