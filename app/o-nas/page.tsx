import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "O nas",
  description:
    "Auto-Serwis Kuczak: warsztat samochodowy w Legnicy czynny 24 h na dobę. Poznaj zasady, według których pracujemy.",
  alternates: { canonical: "/o-nas" },
};

export default function ONasPage() {
  return (
    <main id="tresc">
      <section className="k-pagehero k-pagehero--photo k-dark" aria-labelledby="h1">
        <Image
          src="/img/hero-o-nas.webp"
          alt="Dwóch mechaników tyłem ogląda podwozie klasyka na podnośniku z latarką"
          width={2000}
          height={1125}
          sizes="100vw"
          priority
          className="k-hero__bg k-hero__bg--flip"
        />{" "}
        <span className="k-photo__tag">Zdjęcie poglądowe</span>
        <div className="k-wrap">
          <ol className="k-crumbs" aria-label="Okruszki">
            <li>
              <Link href="/">Strona główna</Link>
            </li>
            <li aria-current="page">O nas</li>
          </ol>
          <div className="k-pagehero__grid" style={{ alignItems: "center" }}>
            <div>
              <p className="k-eyebrow">O&nbsp;nas</p>
              <h1 id="h1" className="k-h1" style={{ marginTop: "22px" }}>
                Warsztat, który <br className="k-br" />
                <em>nie zamyka bramy</em>
              </h1>
              <p className="k-lead">
                Nowy warsztat w&nbsp;Legnicy, czynny całą dobę. Nie ukrywamy, jak pracujemy: kosztorys przed naprawą,
                zużyte części do wglądu i&nbsp;gwarancja na piśmie.
              </p>
              <div className="k-btns">
                <a className="k-btn" href="#zes-h">
                  Poznaj zespół
                </a>
                <a className="k-btn k-btn--ghost" href={site.telHref}>
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-phone" />
                  </svg>
                  Zadzwoń 24h
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="k-sec" aria-labelledby="his-h">
        <div className="k-wrap k-split k-split--57" style={{ alignItems: "center" }}>
          <div
            className="k-photoph"
            style={{ aspectRatio: "4/5", clipPath: "polygon(0 0,calc(100% - 48px) 0,100% 48px,100% 100%,0 100%)" }}
          >
            <span>
              Marek Kuczak
              <br />
              właściciel · mistrz mechanik
            </span>
          </div>
          <div>
            <p className="k-eyebrow">Kim jesteśmy</p>
            <h2 id="his-h" className="k-h2" style={{ marginTop: "20px" }}>
              Nowy warsztat, <br className="k-br" />
              <em>doświadczone ręce</em>
            </h2>
            <p className="k-lead" style={{ marginTop: "24px" }}>
              Auto-Serwis Kuczak otworzyliśmy w&nbsp;2026 roku przy ul.&nbsp;Przemysłowej w&nbsp;Legnicy. Warsztat jest
              nowy, ale ludzie przy kluczach nie: każdy z&nbsp;nas ma za sobą lata pracy w&nbsp;innych serwisach. Zasada
              obowiązuje od pierwszego dnia: najpierw diagnoza i&nbsp;kosztorys, potem naprawa.
            </p>
            <p className="k-muted" style={{ marginTop: "18px" }}>
              Zbudowaliśmy go od zera wokół tego, czego w&nbsp;okolicy brakowało: serwisu, który odbiera telefon
              w&nbsp;nocy, i&nbsp;kanałów, na których kierowca może sam wymienić olej czy klocki. Nowa hala, nowy sprzęt
              diagnostyczny i&nbsp;czyste stanowiska.
            </p>
          </div>
        </div>
      </section>
      <section className="k-sec" aria-labelledby="zes-h">
        <div className="k-wrap">
          <div className="k-sechead">
            <div>
              <p className="k-eyebrow">Zespół</p>
              <h2 id="zes-h" className="k-h2">
                Ludzie <em>przy kluczach</em>
              </h2>
            </div>
            <p>Mały zespół: każde auto ma jedną osobę, która za nie odpowiada od przyjęcia do odbioru.</p>
          </div>
          <div className="k-g3">
            <figure>
              <div className="k-photoph" style={{ aspectRatio: "4/5" }}>
                Marek
                <br />
                Kuczak
              </div>
              <figcaption style={{ marginTop: "16px" }}>
                <b className="k-h3" style={{ display: "block" }}>
                  Marek Kuczak
                </b>
                <span className="k-mono k-muted">Właściciel · mistrz mechanik</span>
              </figcaption>
            </figure>
            <figure>
              <div className="k-photoph" style={{ aspectRatio: "4/5" }}>
                Paweł
                <br />
                Nowicki
              </div>
              <figcaption style={{ marginTop: "16px" }}>
                <b className="k-h3" style={{ display: "block" }}>
                  Paweł Nowicki
                </b>
                <span className="k-mono k-muted">Diagnosta · elektryka i&nbsp;sterowniki</span>
              </figcaption>
            </figure>
            <figure>
              <div className="k-photoph" style={{ aspectRatio: "4/5" }}>
                Tomasz
                <br />
                Lis
              </div>
              <figcaption style={{ marginTop: "16px" }}>
                <b className="k-h3" style={{ display: "block" }}>
                  Tomasz Lis
                </b>
                <span className="k-mono k-muted">Mechanik nocnej zmiany · zawieszenia i&nbsp;hamulce</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="k-sec k-dark" aria-labelledby="licz-h">
        <div className="k-wrap">
          <div className="k-sechead">
            <div>
              <p className="k-eyebrow">W&nbsp;liczbach</p>
              <h2 id="licz-h" className="k-h2">
                Warsztat <em>w&nbsp;liczbach</em>
              </h2>
            </div>
            <p>Nowy warsztat, od pierwszego dnia czynny całą dobę.</p>
          </div>
          <div className="k-g4">
            <div style={{ borderTop: "2px solid var(--k-cream-hi)", paddingTop: "18px" }}>
              <p className="k-display" style={{ fontSize: "96px", color: "var(--k-accent)" }}>
                2026
              </p>
              <p className="k-mono" style={{ marginTop: "14px" }}>
                rok otwarcia
              </p>
            </div>
            <div style={{ borderTop: "2px solid var(--k-cream-hi)", paddingTop: "18px" }}>
              <p className="k-display" style={{ fontSize: "96px", color: "var(--k-accent)" }}>
                24&nbsp;h
              </p>
              <p className="k-mono" style={{ marginTop: "14px" }}>
                czynne całą dobę
              </p>
            </div>
            <div style={{ borderTop: "2px solid var(--k-cream-hi)", paddingTop: "18px" }}>
              <p className="k-display" style={{ fontSize: "96px", color: "var(--k-accent)" }}>
                14
              </p>
              <p className="k-mono" style={{ marginTop: "14px" }}>
                kategorii usług
              </p>
            </div>
            <div style={{ borderTop: "2px solid var(--k-cream-hi)", paddingTop: "18px" }}>
              <p className="k-display" style={{ fontSize: "96px", color: "var(--k-accent)" }}>
                0&nbsp;zł
              </p>
              <p className="k-mono" style={{ marginTop: "14px" }}>
                za wycenę naprawy
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="k-cta k-red" aria-labelledby="cta-h">
        <div className="k-wrap k-cta__in">
          <div>
            <h2 id="cta-h" className="k-h2" style={{ color: "var(--k-cream-hi)" }}>
              Sprawdź nas przy najbliższej awarii.
            </h2>
            <a className="k-cta__phone" href={site.telHref}>
              {site.phone}
            </a>
          </div>
          <div className="k-btns">
            <a className="k-btn k-btn--ink" href={site.telHref}>
              <svg className="k-ic" aria-hidden="true">
                <use href="#i-phone" />
              </svg>
              Zadzwoń 24h
            </a>
            <Link className="k-btn k-btn--light" href="/kontakt">
              Napisz do nas
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
