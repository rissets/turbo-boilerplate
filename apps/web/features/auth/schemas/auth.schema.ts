import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Gunakan email yang valid"),
  password: z.string().min(8, "Password minimal 8 karakter")
});

export const registerSchema = loginSchema.extend({
  firstName: z.string().min(1, "Nama depan wajib diisi"),
  lastName: z.string().min(1, "Nama belakang wajib diisi")
});

export const forgotPasswordSchema = z.object({
  email: z.string().email("Gunakan email yang valid")
});

export const resetPasswordSchema = z.object({
  uid: z.string().min(1, "UID wajib diisi"),
  token: z.string().min(1, "Token wajib diisi"),
  newPassword: z.string().min(8, "Password minimal 8 karakter")
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;