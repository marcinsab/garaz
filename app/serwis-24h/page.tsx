import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Serwis 24h",
  description:
    "Warsztat samochodowy czynny całą dobę, 7 dni w tygodniu. Awaria w nocy? Dzwoń do Auto-Serwisu Kuczak w Legnicy.",
  alternates: { canonical: "/serwis-24h" },
};

export default function Serwis24hPage() {
  return (
    <main id="tresc">
      <section className="k-pagehero k-pagehero--photo k-dark" aria-labelledby="h1">
        <Image
          src="/img/hero-serwis-24h.webp"
          alt="Wjazd do warsztatu nocą, otwarta i oświetlona brama, w środku klasyk"
          width={2000}
          height={1125}
          sizes="100vw"
          priority
          className="k-hero__bg"
          style={{ objectPosition: "70% 50%" }}
        />{" "}
        <span className="k-photo__tag">Zdjęcie poglądowe</span>
        <div className="k-wrap">
          <ol className="k-crumbs" aria-label="Okruszki">
            <li>
              <Link href="/">Strona główna</Link>
            </li>
            <li aria-current="page">Serwis 24h</li>
          </ol>
          <div className="k-pagehero__grid" style={{ alignItems: "center" }}>
            <div>
              <p className="k-eyebrow">Serwis 24h</p>
              <h1 id="h1" className="k-h1" style={{ marginTop: "22px" }}>
                Serwis czynny <br className="k-br" />
                <em>całą dobę</em>
              </h1>
              <p className="k-lead">
                Awaria nie wybiera godzin, więc my też nie. Dzwoń o&nbsp;każdej porze: przyjmiemy auto, zdiagnozujemy
                usterkę i&nbsp;zadzwonimy z&nbsp;kosztorysem, zanim cokolwiek naprawimy.
              </p>
              <div className="k-btns">
                <a className="k-btn" href={site.telHref}>
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-phone" />
                  </svg>
                  Zadzwoń 24h
                </a>
                <a className="k-btn k-btn--ghost" href="#noc">
                  Jak działamy w&nbsp;nocy
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="noc" className="k-sec k-dark" aria-labelledby="noc-h">
        <div className="k-wrap k-split k-split--57" style={{ alignItems: "center" }}>
          <figure className="k-photo k-photo--chamfer" style={{ aspectRatio: "4/3" }}>
            <Image
              src="/img/klasyk-noc.jpg"
              alt="Bordowy klasyk na podnośniku w warsztacie nocą"
              width={2000}
              height={1125}
              sizes="(max-width: 900px) 100vw, 50vw"
              style={{ objectPosition: "66% 55%" }}
            />{" "}
            <span className="k-photo__tag">Zdjęcie poglądowe</span>
          </figure>
          <div>
            <p className="k-eyebrow">Nocne przyjęcie auta</p>
            <h2 id="noc-h" className="k-h2" style={{ marginTop: "20px" }}>
              Awaria o&nbsp;trzeciej. <br className="k-br" />
              <em>Rano wiesz, co dalej.</em>
            </h2>
            <ol className="k-steps k-steps--v" style={{ marginTop: "40px" }}>
              <li className="k-step">
                <span className="k-step__n">01</span>
                <h3 className="k-h3">Zadzwoń</h3>
                <p>Podaj markę, objawy i&nbsp;miejsce, w&nbsp;którym stoisz. Odbieramy całą dobę.</p>
              </li>
              <li className="k-step">
                <span className="k-step__n">02</span>
                <h3 className="k-h3">Przyjeżdżasz</h3>
                <p>Brama jest otwarta. Przyjmujemy auto od razu, także w&nbsp;nocy i&nbsp;w&nbsp;święta.</p>
              </li>
              <li className="k-step">
                <span className="k-step__n">03</span>
                <h3 className="k-h3">Diagnoza</h3>
                <p>Auto trafia na stanowisko. Sprawdzamy, co się stało, i&nbsp;zapisujemy, co trzeba zrobić.</p>
              </li>
              <li className="k-step">
                <span className="k-step__n">04</span>
                <h3 className="k-h3">Rano dzwonimy</h3>
                <p>
                  Z&nbsp;diagnozą i&nbsp;kosztorysem. Po Twojej zgodzie zaczynamy naprawę, a&nbsp;auto zastępcze już
                  czeka.
                </p>
              </li>
            </ol>
          </div>
        </div>
      </section>
      <section className="k-cta k-red" aria-labelledby="cta-h">
        <div className="k-wrap k-cta__in">
          <div>
            <h2 id="cta-h" className="k-h2" style={{ color: "var(--k-cream-hi)" }}>
              Awaria? <br className="k-br" />
              Dzwoń o&nbsp;każdej porze.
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
