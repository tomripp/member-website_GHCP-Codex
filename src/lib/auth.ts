import { cookies } from "next/headers";
import { db } from "@/lib/db";
import { hashToken } from "@/lib/crypto";
import { SESSION_COOKIE, signSession, verifySession } from "@/lib/session";

const DAY_MS = 24 * 60 * 60 * 1000;
const HOUR_MS = 60 * 60 * 1000;

export async function createAuthCookie(userId: string, email: string): Promise<string> {
  return signSession(userId, email);
}

export async function getCurrentUser() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const payload = await verifySession(token);
  if (!payload?.userId) return null;

  return db.user.findUnique({ where: { id: payload.userId } });
}

export async function requireVerifiedUser() {
  const user = await getCurrentUser();
  if (!user || !user.emailVerifiedAt) return null;
  return user;
}

export async function createVerificationToken(userId: string): Promise<string> {
  const raw = crypto.randomUUID() + crypto.randomUUID();
  await db.verificationToken.create({
    data: {
      userId,
      tokenHash: hashToken(raw),
      expiresAt: new Date(Date.now() + DAY_MS),
    },
  });
  return raw;
}

export async function createPasswordResetToken(userId: string): Promise<string> {
  const raw = crypto.randomUUID() + crypto.randomUUID();
  await db.passwordResetToken.create({
    data: {
      userId,
      tokenHash: hashToken(raw),
      expiresAt: new Date(Date.now() + HOUR_MS),
    },
  });
  return raw;
}
