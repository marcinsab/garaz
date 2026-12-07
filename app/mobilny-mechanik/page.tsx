import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mobilny mechanik z dojazdem",
  description:
    "Mechanik przyjeżdża do Ciebie w Legnicy i okolicach. Pomoc na miejscu, gdy auto nie może dojechać do warsztatu.",
  alternates: { canonical: "/mobilny-mechanik" },
};

export default function MobilnyMechanikPage() {
  return (
    <main id="tresc">
      <section className="k-pagehero k-pagehero--photo k-dark" aria-labelledby="h1">
        <Image
          src="/img/mobilny-mechanik.webp"
          alt="Mechanik przy bordowym klasyku z otwartą maską, obok furgon serwisowy z narzędziami, noc"
          width={2000}
          height={1143}
          sizes="100vw"
          priority
          className="k-hero__bg"
          style={{ objectPosition: "70% 55%" }}
        />{" "}
        <span className="k-photo__tag">Zdjęcie poglądowe</span>
        <div className="k-wrap">
          <ol className="k-crumbs" aria-label="Okruszki">
            <li>
              <Link href="/">Strona główna</Link>
            </li>
            <li>
              <Link href="/uslugi">Usługi</Link>
            </li>
            <li aria-current="page">Mobilny mechanik</li>
          </ol>
          <div className="k-pagehero__grid" style={{ alignItems: "center" }}>
            <div>
              <p className="k-eyebrow">Usługa 12 · Legnica i&nbsp;okolice</p>
              <h1 id="h1" className="k-h1" style={{ marginTop: "22px" }}>
                Mobilny mechanik <br className="k-br" />
                <em>z&nbsp;dojazdem</em>
              </h1>
              <p className="k-lead">
                Auto nie odpala pod domem albo stanęło w&nbsp;trasie? Mechanik przyjedzie z&nbsp;narzędziami, sprawdzi,
                co się stało, i&nbsp;naprawi na miejscu to, co da się naprawić.
              </p>
              <div className="k-btns">
                <a className="k-btn" href={site.telHref}>
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-phone" />
                  </svg>
                  Zadzwoń, by się umówić
                </a>
                <a className="k-btn k-btn--ghost" href="#umow">
                  Jak się umówić
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="k-sec k-lo" aria-labelledby="zak-h">
        <div className="k-wrap">
          <div className="k-sechead">
            <div>
              <p className="k-eyebrow">Zakres prac</p>
              <h2 id="zak-h" className="k-h2">
                Co zrobimy <br className="k-br" />
                <em>na miejscu</em>
              </h2>
            </div>
            <p>
              Dojeżdżamy do domu, pod firmę i&nbsp;na parking. Jeśli naprawa wymaga podnośnika, umawiamy przyjęcie auta
              w&nbsp;warsztacie.
            </p>
          </div>
          <div className="k-g3">
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-bolt" />
                  </svg>
                </span>
                <span className="k-tag__code">01</span>
              </div>
              <h3 className="k-h3">Rozruch i&nbsp;akumulator</h3>
              <p>Uruchomienie auta, test akumulatora i&nbsp;ładowania, wymiana akumulatora na miejscu.</p>
            </article>
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-tire" />
                  </svg>
                </span>
                <span className="k-tag__code">02</span>
              </div>
              <h3 className="k-h3">Koło i&nbsp;opona</h3>
              <p>Wymiana koła na zapasowe albo doraźna naprawa przebitej opony.</p>
            </article>
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-gauge" />
                  </svg>
                </span>
                <span className="k-tag__code">03</span>
              </div>
              <h3 className="k-h3">Diagnostyka na miejscu</h3>
              <p>Odczyt błędów komputerem, zanim zdecydujesz, co dalej z&nbsp;autem.</p>
            </article>
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-tools" />
                  </svg>
                </span>
                <span className="k-tag__code">04</span>
              </div>
              <h3 className="k-h3">Drobne naprawy</h3>
              <p>Żarówki, bezpieczniki, paski, przewody i&nbsp;inne usterki, które nie wymagają podnośnika.</p>
            </article>
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-drop" />
                  </svg>
                </span>
                <span className="k-tag__code">05</span>
              </div>
              <h3 className="k-h3">Płyny i&nbsp;wycieki</h3>
              <p>Uzupełnienie oleju lub płynu chłodzącego i&nbsp;sprawdzenie, skąd cieknie.</p>
            </article>
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-truck" />
                  </svg>
                </span>
                <span className="k-tag__code">06</span>
              </div>
              <h3 className="k-h3">Gdy trzeba do warsztatu</h3>
              <p>Jeśli nie da się naprawić na miejscu, ustalamy od razu termin przyjęcia auta.</p>
            </article>
          </div>
        </div>
      </section>
      <section id="umow" className="k-sec k-lo" aria-labelledby="umow-h">
        <div className="k-wrap k-split k-split--75" style={{ alignItems: "start" }}>
          <div>
            <p className="k-eyebrow">Jak się umówić</p>
            <h2 id="umow-h" className="k-h2" style={{ marginTop: "20px" }}>
              Wezwij <em>mechanika</em>
            </h2>
            <p className="k-lead k-muted" style={{ marginTop: "20px", marginBottom: "32px" }}>
              Zadzwoń: podaj adres, markę auta i&nbsp;objawy. Powiemy, kiedy możemy przyjechać.
            </p>
            <div className="k-contact">
              <a href={site.telHref}>
                <span className="k-mono">Zadzwoń · całą dobę</span>
                <b>{site.phone}</b>
              </a>{" "}
              <a href={site.mailHref}>
                <span className="k-mono">Napisz</span>
                <b>{site.email}</b>
              </a>
            </div>
            <div className="k-btns" style={{ marginTop: "24px" }}>
              <a className="k-btn" href={site.telHref}>
                <svg className="k-ic" aria-hidden="true">
                  <use href="#i-phone" />
                </svg>
                Zadzwoń
              </a>
              <Link className="k-btn k-btn--ghost" href="/kontakt">
                Napisz do nas
              </Link>
            </div>
          </div>
          <aside className="k-tag k-tag--ink" style={{ position: "sticky", top: "24px" }}>
            <div className="k-tag__top">
              <span className="k-tag__icon">
                <svg className="k-ic" aria-hidden="true">
                  <use href="#i-key" />
                </svg>
              </span>
              <span className="k-tag__code">Dobrze wiedzieć</span>
            </div>
            <ul className="k-checks" style={{ marginTop: "4px", fontSize: "15px" }}>
              <li>
                <svg className="k-ic" aria-hidden="true">
                  <use href="#i-check" />
                </svg>
                <span>Wycena jest bezpłatna i&nbsp;poznasz ją, zanim zaczniemy.</span>
              </li>
              <li>
                <svg className="k-ic" aria-hidden="true">
                  <use href="#i-check" />
                </svg>
                <span>Podaj dokładny adres i&nbsp;to, gdzie stoi auto.</span>
              </li>
              <li>
                <svg className="k-ic" aria-hidden="true">
                  <use href="#i-check" />
                </svg>
                <span>Przy awarii w&nbsp;nocy dzwoń na ten sam numer, całą dobę.</span>
              </li>
            </ul>
          </aside>
        </div>
      </section>
      <section className="k-cta k-red" aria-labelledby="cta-h">
        <div className="k-wrap k-cta__in">
          <div>
            <h2 id="cta-h" className="k-h2" style={{ color: "var(--k-cream-hi)" }}>
              Auto nie rusza? <br className="k-br" />
              Przyjedziemy do Ciebie.
            </h2>
            <a className="k-cta__phone" href={site.telHref}>
              {site.phone}
            </a>
          </div>
          <div className="k-btns">
            <Link className="k-btn k-btn--ink" href="/kontakt">
              Napisz do nas
            </Link>
            <a className="k-btn k-btn--light" href={site.telHref}>
              Zadzwoń 24h
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
