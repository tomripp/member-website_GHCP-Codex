"use client";

import { FormEvent, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { AuthCard } from "@/components/auth/AuthCard";

export default function LoginPage() {
  const router = useRouter();
  const params = useParams<{ locale: string }>();
  const locale = params.locale === "de" ? "de" : "en";
  const t =
    locale === "de"
      ? {
          title: "Anmelden",
          password: "Passwort",
          loading: "Lädt...",
          submit: "Anmelden",
          failed: "Anmeldung fehlgeschlagen",
        }
      : {
          title: "Login",
          password: "Password",
          loading: "Loading...",
          submit: "Login",
          failed: "Login failed",
        };
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(event.currentTarget);
    const payload = {
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      locale,
    };

    const response = await fetch("/api/auth/login", {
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

    if (data.verified) {
      router.push(`/${locale}/member`);
    } else {
      router.push(`/${locale}/verify-required`);
    }
    router.refresh();
  }

  return (
    <AuthCard title={t.title}>
      <form onSubmit={onSubmit} className="form">
        <input name="email" type="email" placeholder="Email" required />
        <input name="password" type="password" placeholder={t.password} required />
        {error ? <p className="error">{error}</p> : null}
        <button className="button" disabled={loading} type="submit">
          {loading ? t.loading : t.submit}
        </button>
      </form>
    </AuthCard>
  );
}
