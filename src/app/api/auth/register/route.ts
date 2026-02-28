import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { createVerificationToken } from "@/lib/auth";
import { hashPassword } from "@/lib/crypto";
import { sendVerificationEmail } from "@/lib/email";
import { registerSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = registerSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const { email, password, locale } = parsed.data;

  const existing = await db.user.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json({ error: "Email already registered" }, { status: 409 });
  }

  const user = await db.user.create({
    data: {
      email,
      passwordHash: await hashPassword(password),
    },
  });

  const token = await createVerificationToken(user.id);
  await sendVerificationEmail(email, locale, token);

  return NextResponse.json({ ok: true });
}
