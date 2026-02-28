"use client";

import { FormEvent, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";

export default function ResetPasswordPage() {
  const params = useParams<{ locale: string }>();
  const locale = params.locale === "de" ? "de" : "en";
  const t =
    locale === "de"
      ? {
          title: "Passwort zurücksetzen",
          input: "Neues Passwort",
          submit: "Passwort aktualisieren",
          error: "Reset fehlgeschlagen. Token ist ungültig oder abgelaufen.",
          success: "Passwort erfolgreich aktualisiert.",
        }
      : {
          title: "Reset password",
          input: "New password",
          submit: "Update password",
          error: "Reset failed. Token may be invalid or expired.",
          success: "Password updated successfully.",
        };
  const token = useSearchParams().get("token");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const formData = new FormData(event.currentTarget);

    const response = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        token,
        password: String(formData.get("password") ?? ""),
        locale,
      }),
    });

    if (!response.ok) {
      setError(t.error);
      return;
    }

    setMessage(t.success);
  }

  return (
    <section className="card authCard">
      <h1>{t.title}</h1>
      <form onSubmit={onSubmit} className="form">
        <input name="password" type="password" minLength={8} placeholder={t.input} required />
        <button type="submit" className="button">{t.submit}</button>
      </form>
      {error ? <p className="error">{error}</p> : null}
      {message ? <p className="success">{message}</p> : null}
    </section>
  );
}
