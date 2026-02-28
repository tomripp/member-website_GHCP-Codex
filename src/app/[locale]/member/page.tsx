import { redirect } from "next/navigation";
import { getDictionary, isLocale } from "@/lib/i18n";
import { requireVerifiedUser } from "@/lib/auth";

export default async function MemberPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    redirect("/en");
  }

  const user = await requireVerifiedUser();
  if (!user) {
    redirect(`/${locale}/verify-required`);
  }

  const dict = getDictionary(locale);

  return (
    <section className="card">
      <h1>{dict.member.title}</h1>
      <p>{dict.member.description}</p>
      <p className="muted">{user.email}</p>
    </section>
  );
}
