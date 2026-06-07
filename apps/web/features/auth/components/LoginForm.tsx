"use client";

import { useForm } from "react-hook-form";
import Link from "next/link";

import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";

import { useLogin } from "../hooks/useAuthActions";
import { type LoginInput, loginSchema } from "../schemas/auth.schema";

import { AuthShell } from "./AuthShell";
import { SocialLoginButtons } from "./SocialLoginButtons";

export function LoginForm() {
  const login = useLogin();
  const form = useForm<LoginInput>({ resolver: zodResolver(loginSchema), defaultValues: { email: "", password: "" } });

  return (
    <AuthShell description="Masuk dengan email atau provider sosial." title="Login">
      <form className="space-y-5" onSubmit={form.handleSubmit((values) => login.mutate(values))}>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" {...form.register("email")} />
          <p className="text-xs text-red-500">{form.formState.errors.email?.message}</p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" {...form.register("password")} />
          <p className="text-xs text-red-500">{form.formState.errors.password?.message}</p>
        </div>
        <Button className="w-full" disabled={login.isPending} type="submit">
          {login.isPending ? "Memproses..." : "Login"}
        </Button>
      </form>
      <SocialLoginButtons />
      <div className="mt-6 flex justify-between text-sm text-muted-foreground">
        <Link href="/forgot-password">Lupa password?</Link>
        <Link href="/register">Buat akun</Link>
      </div>
    </AuthShell>
  );
}