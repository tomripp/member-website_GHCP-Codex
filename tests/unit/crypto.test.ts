import { describe, expect, it } from "vitest";
import { createRawToken, hashPassword, hashToken, verifyPassword } from "@/lib/crypto";

describe("crypto utilities", () => {
  it("hashes and verifies passwords", async () => {
    const raw = "StrongPass123!";
    const hashed = await hashPassword(raw);

    expect(hashed).not.toBe(raw);
    await expect(verifyPassword(raw, hashed)).resolves.toBe(true);
    await expect(verifyPassword("wrong", hashed)).resolves.toBe(false);
  });

  it("creates a random token and deterministic hash", () => {
    const token = createRawToken();
    expect(token).toHaveLength(64);

    const hashA = hashToken(token);
    const hashB = hashToken(token);
    expect(hashA).toHaveLength(64);
    expect(hashA).toBe(hashB);
  });
});
