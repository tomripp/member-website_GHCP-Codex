import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/lib/i18n";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);

  return (
    <section className="hero card">
      <h1>{dict.home.title}</h1>
      <p>{dict.home.description}</p>
      <div className="actions">
        <Link className="button" href={`/${locale}/member`}>
          {dict.home.ctaMember}
        </Link>
        <Link className="button secondary" href={`/${locale}/register`}>
          {dict.home.ctaRegister}
        </Link>
      </div>
    </section>
  );
}
