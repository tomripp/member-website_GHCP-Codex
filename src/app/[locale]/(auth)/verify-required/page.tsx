import Link from "next/link";

export default async function VerifyRequiredPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t =
    locale === "de"
      ? {
          title: "E-Mail-Verifizierung erforderlich",
          text: "Sie müssen zuerst Ihre E-Mail verifizieren, um Mitgliederinhalte zu sehen.",
          back: "Zur Anmeldung",
        }
      : {
          title: "Email verification required",
          text: "You must verify your email before accessing member content.",
          back: "Back to login",
        };

  return (
    <section className="card">
      <h1>{t.title}</h1>
      <p>{t.text}</p>
      <Link href={`/${locale}/login`} className="button">{t.back}</Link>
    </section>
  );
}
