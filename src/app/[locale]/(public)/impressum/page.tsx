import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/lib/i18n";

export default async function ImpressumPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);

  return (
    <section className="card">
      <h1>{dict.impressum.title}</h1>
      <p>{dict.impressum.company}</p>
      <p>{dict.impressum.owner}</p>
      <p>{dict.impressum.address}</p>
    </section>
  );
}
