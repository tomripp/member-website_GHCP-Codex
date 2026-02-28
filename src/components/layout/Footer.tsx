import Link from "next/link";
import { Dictionary, Locale } from "@/lib/i18n";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="footer">
      <div className="container footerInner">
        <span>© {new Date().getFullYear()} Placeholder Media</span>
        <Link href={`/${locale}/impressum`}>{dict.nav.impressum}</Link>
      </div>
    </footer>
  );
}
