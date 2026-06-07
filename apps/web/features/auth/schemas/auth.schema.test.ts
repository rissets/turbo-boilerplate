import { describe, expect, it } from "vitest";

import { loginSchema, registerSchema, resetPasswordSchema } from "./auth.schema";

describe("auth schemas", () => {
  it("accepts valid login payloads", () => {
    const result = loginSchema.safeParse({
      email: "user@example.com",
      password: "password123"
    });

    expect(result.success).toBe(true);
  });

  it("rejects invalid login email and short password", () => {
    const result = loginSchema.safeParse({
      email: "not-an-email",
      password: "short"
    });

    expect(result.success).toBe(false);
  });

  it("requires first and last name during registration", () => {
    const result = registerSchema.safeParse({
      email: "user@example.com",
      password: "password123",
      firstName: "",
      lastName: ""
    });

    expect(result.success).toBe(false);
  });

  it("accepts reset password payloads", () => {
    const result = resetPasswordSchema.safeParse({
      uid: "abc",
      token: "token",
      newPassword: "password123"
    });

    expect(result.success).toBe(true);
  });
});
