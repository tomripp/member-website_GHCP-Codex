import { describe, expect, it } from "vitest";
import {
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
} from "@/lib/validation";

describe("validation schemas", () => {
  it("accepts a valid registration payload", () => {
    const parsed = registerSchema.safeParse({
      email: "user@example.com",
      password: "Password123",
      locale: "en",
    });

    expect(parsed.success).toBe(true);
  });

  it("rejects invalid login payload", () => {
    const parsed = loginSchema.safeParse({
      email: "not-an-email",
      password: "",
    });

    expect(parsed.success).toBe(false);
  });

  it("applies defaults and reset token constraints", () => {
    const forgotParsed = forgotPasswordSchema.parse({
      email: "user@example.com",
    });
    expect(forgotParsed.locale).toBe("en");

    const resetParsed = resetPasswordSchema.safeParse({
      token: "short",
      password: "Password123",
    });
    expect(resetParsed.success).toBe(false);
  });
});
