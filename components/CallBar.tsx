import Link from "next/link";
import { Icon } from "@/components/Icons";
import { site } from "@/lib/site";

/** Dolny pasek szybkich akcji, widoczny tylko na telefonie. */
export function CallBar() {
  return (
    <nav className="k-callbar" aria-label="Szybkie akcje">
      <a href={site.telHref}>
        <Icon name="phone" />
        Zadzwoń 24h
      </a>
      <Link href="/kontakt#formularz">
        <Icon name="clock" />
        Umów
      </Link>
      <Link href="/kontakt#dojazd">
        <Icon name="pin" />
        Dojazd
      </Link>
    </nav>
  );
}
