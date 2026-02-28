"use client";

import { FormEvent, useState } from "react";
import { useParams } from "next/navigation";

export default function ForgotPasswordPage() {
  const params = useParams<{ locale: string }>();
  const locale = params.locale === "de" ? "de" : "en";
  const t =
    locale === "de"
      ? {
          title: "Passwort vergessen",
          submit: "Reset-Link senden",
          success: "Wenn das Konto existiert, wurde ein Reset-Link gesendet.",
        }
      : {
          title: "Forgot password",
          submit: "Send reset link",
          success: "If the account exists, a reset link has been sent.",
        };
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: String(formData.get("email") ?? ""),
        locale,
      }),
    });

    setMessage(t.success);
  }

  return (
    <section className="card authCard">
      <h1>{t.title}</h1>
      <form onSubmit={onSubmit} className="form">
        <input name="email" type="email" placeholder="Email" required />
        <button type="submit" className="button">{t.submit}</button>
      </form>
      {message ? <p className="success">{message}</p> : null}
    </section>
  );
}
