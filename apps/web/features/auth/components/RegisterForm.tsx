"use client";

import { useForm } from "react-hook-form";
import Link from "next/link";

import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";

import { useRegister } from "../hooks/useAuthActions";
import { type RegisterInput, registerSchema } from "../schemas/auth.schema";

import { AuthShell } from "./AuthShell";

export function RegisterForm() {
  const register = useRegister();
  const form = useForm<RegisterInput>({ resolver: zodResolver(registerSchema), defaultValues: { email: "", firstName: "", lastName: "", password: "" } });

  return (
    <AuthShell description="Buat akun baru untuk mengakses dashboard." title="Register">
      <form className="space-y-5" onSubmit={form.handleSubmit((values) => register.mutate(values))}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="firstName">Nama depan</Label>
            <Input id="firstName" {...form.register("firstName")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastName">Nama belakang</Label>
            <Input id="lastName" {...form.register("lastName")} />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" {...form.register("email")} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" {...form.register("password")} />
        </div>
        <Button className="w-full" disabled={register.isPending} type="submit">
          {register.isPending ? "Memproses..." : "Register"}
        </Button>
      </form>
      <p className="mt-6 text-sm text-muted-foreground">
        Sudah punya akun? <Link href="/login">Login</Link>
      </p>
    </AuthShell>
  );
}