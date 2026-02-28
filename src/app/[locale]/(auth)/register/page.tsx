"use client";

import { FormEvent, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { AuthCard } from "@/components/auth/AuthCard";

export default function RegisterPage() {
  const router = useRouter();
  const params = useParams<{ locale: string }>();
  const locale = params.locale === "de" ? "de" : "en";
  const t =
    locale === "de"
      ? {
          title: "Registrieren",
          password: "Passwort (mind. 8 Zeichen)",
          loading: "Lädt...",
          submit: "Registrieren",
          failed: "Registrierung fehlgeschlagen",
          success: "Konto erstellt. Prüfen Sie Ihre E-Mails für den Verifizierungslink.",
        }
      : {
          title: "Register",
          password: "Password (min 8 chars)",
          loading: "Loading...",
          submit: "Register",
          failed: "Registration failed",
          success: "Account created. Check your email for verification link.",
        };
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const payload = {
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      locale,
    };

    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      setError(data.error ?? t.failed);
      setLoading(false);
      return;
    }

    setMessage(t.success);
    setLoading(false);
    router.push(`/${locale}/login`);
  }

  return (
    <AuthCard title={t.title}>
      <form onSubmit={onSubmit} className="form">
        <input name="email" type="email" placeholder="Email" required />
        <input name="password" type="password" placeholder={t.password} required minLength={8} />
        {error ? <p className="error">{error}</p> : null}
        {message ? <p className="success">{message}</p> : null}
        <button className="button" disabled={loading} type="submit">
          {loading ? t.loading : t.submit}
        </button>
      </form>
    </AuthCard>
  );
}
