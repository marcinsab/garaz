import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

const services = [
  { href: "/uslugi/diagnostyka-komputerowa", label: "Diagnostyka komputerowa" },
  { href: "/uslugi/mechanika-silnika", label: "Mechanika silnika" },
  { href: "/uslugi", label: "Hamulce i zawieszenie" },
  { href: "/uslugi", label: "Klimatyzacja" },
  { href: "/uslugi", label: "Przeglądy i oleje" },
  { href: "/uslugi/wulkanizacja", label: "Wulkanizacja" },
  { href: "/uslugi/sklad-opon", label: "Skład opon" },
  { href: "/mobilny-mechanik", label: "Mobilny mechanik" },
];
const workshop = [
  { href: "/serwis-24h", label: "Serwis 24h" },
  { href: "/wynajem-kanalu", label: "Wynajem kanału" },
  { href: "/o-nas", label: "O nas" },
];

export function Footer() {
  return (
    <footer className="k-foot k-dark">
      <div className="k-wrap">
        <div className="k-foot__grid">
          <div className="k-foot__logo">
            <Image src="/logo.svg" alt="Auto-Serwis Kuczak" width={96} height={96} unoptimized />
            <p style={{ maxWidth: "26em" }}>
              Warsztat samochodowy czynny 24&nbsp;h na dobę. Auto zastępcze na czas naprawy i&nbsp;kanały do własnych
              napraw.
            </p>
          </div>
          <div>
            <h4>Usługi</h4>
            <ul>
              {services.map((s) => (
                <li key={s.label}>
                  <Link href={s.href}>{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Warsztat</h4>
            <ul>
              {workshop.map((s) => (
                <li key={s.label}>
                  <Link href={s.href}>{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Kontakt</h4>
            <ul>
              <li>
                <a href={site.telHref}>{site.phone}</a>
              </li>
              <li>
                <a href={site.mailHref}>{site.email}</a>
              </li>
              <li>
                {site.street}, {site.city}
              </li>
              <li>Czynne 24&nbsp;h / 7&nbsp;dni</li>
            </ul>
          </div>
        </div>
        <div className="k-foot__bar">
          <span>
            {site.name} · NIP {site.nip} · REGON {site.regon}
          </span>
          <span>Polityka prywatności · Regulamin kanału · Regulamin auta zastępczego</span>
        </div>
      </div>
    </footer>
  );
}
