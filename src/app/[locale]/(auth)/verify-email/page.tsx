"use client";

import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";

export default function VerifyEmailPage() {
  const params = useParams<{ locale: string }>();
  const locale = params.locale === "de" ? "de" : "en";
  const t =
    locale === "de"
      ? {
          title: "E-Mail verifizieren",
          verifying: "Verifizierung läuft...",
          missing: "Verifizierungs-Token fehlt.",
          success: "E-Mail erfolgreich verifiziert. Sie können jetzt den Mitgliederbereich nutzen.",
          failed: "Verifizierung fehlgeschlagen oder Token abgelaufen.",
        }
      : {
          title: "Verify your email",
          verifying: "Verifying...",
          missing: "Missing verification token.",
          success: "Email verified successfully. You can now access member content.",
          failed: "Verification failed or token expired.",
        };
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [status, setStatus] = useState(t.verifying);

  useEffect(() => {
    async function verify() {
      if (!token) {
        setStatus(t.missing);
        return;
      }

      const response = await fetch("/api/auth/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });

      if (response.ok) {
        setStatus(t.success);
      } else {
        setStatus(t.failed);
      }
    }

    verify();
  }, [token, t.failed, t.missing, t.success]);

  return (
    <section className="card">
      <h1>{t.title}</h1>
      <p>{status}</p>
    </section>
  );
}
