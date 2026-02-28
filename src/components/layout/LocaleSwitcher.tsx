import Link from "next/link";
import { Locale } from "@/lib/i18n";

export function LocaleSwitcher({ locale, path }: { locale: Locale; path: string }) {
  const other = locale === "en" ? "de" : "en";
  const targetPath = path.replace(/^\/(en|de)/, `/${other}`) || `/${other}`;

  return (
    <Link href={targetPath} className="chip" aria-label="switch-language">
      {other.toUpperCase()}
    </Link>
  );
}
