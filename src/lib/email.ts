import { Resend } from "resend";

function appUrl(): string {
  return process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
}

function fromEmail(): string {
  return process.env.RESEND_FROM_EMAIL ?? "noreply@example.com";
}

function resendClient(): Resend | null {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

export async function sendVerificationEmail(email: string, locale: string, token: string): Promise<void> {
  const verifyLink = `${appUrl()}/${locale}/verify-email?token=${encodeURIComponent(token)}`;
  const client = resendClient();

  if (!client) {
    console.info(`[DEV EMAIL] Verify ${email}: ${verifyLink}`);
    return;
  }

  await client.emails.send({
    from: fromEmail(),
    to: email,
    subject: "Verify your account",
    html: `<p>Please verify your email:</p><p><a href=\"${verifyLink}\">${verifyLink}</a></p>`,
  });
}

export async function sendPasswordResetEmail(email: string, locale: string, token: string): Promise<void> {
  const resetLink = `${appUrl()}/${locale}/reset-password?token=${encodeURIComponent(token)}`;
  const client = resendClient();

  if (!client) {
    console.info(`[DEV EMAIL] Reset ${email}: ${resetLink}`);
    return;
  }

  await client.emails.send({
    from: fromEmail(),
    to: email,
    subject: "Reset your password",
    html: `<p>Use this link to reset your password:</p><p><a href=\"${resetLink}\">${resetLink}</a></p>`,
  });
}
