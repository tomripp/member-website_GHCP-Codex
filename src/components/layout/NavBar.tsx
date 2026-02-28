"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Dictionary, Locale } from "@/lib/i18n";
import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";

export function NavBar({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push(`/${locale}`);
    router.refresh();
  }

  return (
    <header className="header">
      <div className="container nav">
        <Link href={`/${locale}`} className="brand">KnowledgeHub</Link>
        <nav className="links">
          <Link href={`/${locale}`}>{dict.nav.home}</Link>
          <Link href={`/${locale}/member`}>{dict.nav.member}</Link>
          <Link href={`/${locale}/login`}>{dict.nav.login}</Link>
          <Link href={`/${locale}/register`}>{dict.nav.register}</Link>
          <button type="button" onClick={logout} className="linkButton">{dict.nav.logout}</button>
          <LocaleSwitcher locale={locale} path={pathname || `/${locale}`} />
        </nav>
      </div>
    </header>
  );
}
