import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Diagnostyka komputerowa",
  description:
    "Odczyt błędów, skan sterowników i test elektryki, zanim cokolwiek wymienimy. Diagnostyka komputerowa aut w Legnicy.",
  alternates: { canonical: "/uslugi/diagnostyka-komputerowa" },
};

export default function DiagnostykaPage() {
  return (
    <main id="tresc">
      <section className="k-pagehero k-pagehero--photo k-dark" aria-labelledby="h1">
        <Image
          src="/img/hero-diagnostyka.webp"
          alt="Mechanik trzyma tester diagnostyczny podłączony do silnika klasycznego auta z otwartą maską"
          width={2000}
          height={1116}
          sizes="100vw"
          priority
          className="k-hero__bg"
          style={{ objectPosition: "60% 45%" }}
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
            <li aria-current="page">Diagnostyka komputerowa</li>
          </ol>
          <div className="k-pagehero__grid" style={{ alignItems: "center" }}>
            <div>
              <p className="k-eyebrow">Usługa 01 · przyjęcie auta całą dobę</p>
              <h1 id="h1" className="k-h1" style={{ marginTop: "22px" }}>
                Diagnostyka komputerowa <br className="k-br" />
                <em>w&nbsp;Legnicy</em>
              </h1>
              <p className="k-lead">
                Kontrolka na desce, szarpanie, wyższe spalanie? Odczytamy błędy ze wszystkich sterowników
                i&nbsp;znajdziemy przyczynę, zanim zaczniemy wymieniać części.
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
      <section className="k-sec k-lo" aria-labelledby="kie-h">
        <div className="k-wrap">
          <div className="k-sechead">
            <div>
              <p className="k-eyebrow">Kiedy przyjechać</p>
              <h2 id="kie-h" className="k-h2">
                Objawy, <em>które znasz</em>
              </h2>
            </div>
            <p>Opisujemy je językiem kierowcy, nie warsztatu. Jeśli rozpoznajesz któryś, diagnostyka ma sens.</p>
          </div>
          <div className="k-g3">
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-alert" />
                  </svg>
                </span>
                <span className="k-tag__code">01</span>
              </div>
              <h3 className="k-h3">Świeci kontrolka silnika</h3>
              <p>Żółta lub czerwona, stale albo migająca. Każda ma przyczynę, którą da się odczytać.</p>
            </article>
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-cog" />
                  </svg>
                </span>
                <span className="k-tag__code">02</span>
              </div>
              <h3 className="k-h3">Auto szarpie lub gaśnie</h3>
              <p>Przy ruszaniu, na luzie albo pod obciążeniem.</p>
            </article>
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-drop" />
                  </svg>
                </span>
                <span className="k-tag__code">03</span>
              </div>
              <h3 className="k-h3">Wyższe spalanie niż zwykle</h3>
              <p>Bez wyraźnej przyczyny, od kilku tygodni.</p>
            </article>
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-gauge" />
                  </svg>
                </span>
                <span className="k-tag__code">04</span>
              </div>
              <h3 className="k-h3">Tryb awaryjny</h3>
              <p>Auto traci moc i&nbsp;nie przyspiesza jak dawniej.</p>
            </article>
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-bolt" />
                  </svg>
                </span>
                <span className="k-tag__code">05</span>
              </div>
              <h3 className="k-h3">Problem z&nbsp;rozruchem</h3>
              <p>Kręci, ale nie odpala, albo odpala dopiero za trzecim razem.</p>
            </article>
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-car" />
                  </svg>
                </span>
                <span className="k-tag__code">06</span>
              </div>
              <h3 className="k-h3">Przed zakupem auta</h3>
              <p>Sprawdzisz, czy nikt nie ukrył usterek przed sprzedażą.</p>
            </article>
          </div>
        </div>
      </section>
      <section id="umow" className="k-sec k-lo" aria-labelledby="umow-h">
        <div className="k-wrap k-split k-split--75" style={{ alignItems: "start" }}>
          <div>
            <p className="k-eyebrow">Jak się umówić</p>
            <h2 id="umow-h" className="k-h2" style={{ marginTop: "20px" }}>
              Umów <em>diagnostykę</em>
            </h2>
            <p className="k-lead k-muted" style={{ marginTop: "20px", marginBottom: "32px" }}>
              Zadzwoń albo napisz: podaj markę, model i&nbsp;objawy, a&nbsp;ustalimy termin.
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
                <span>Powiedz, kiedy zaczął się problem i&nbsp;co już robiłeś.</span>
              </li>
              <li>
                <svg className="k-ic" aria-hidden="true">
                  <use href="#i-check" />
                </svg>
                <span>Cenę poznasz przed rozpoczęciem pracy.</span>
              </li>
              <li>
                <svg className="k-ic" aria-hidden="true">
                  <use href="#i-check" />
                </svg>
                <span>Na czas naprawy dostaniesz auto zastępcze.</span>
              </li>
            </ul>
          </aside>
        </div>
      </section>
      <section className="k-cta k-red" aria-labelledby="cta-h">
        <div className="k-wrap k-cta__in">
          <div>
            <h2 id="cta-h" className="k-h2" style={{ color: "var(--k-cream-hi)" }}>
              Kontrolka świeci? <br className="k-br" />
              Umów diagnostykę.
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
