import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Skład opon",
  description: "Przechowanie opon i kół między sezonami. Opisane komplety czekają na Ciebie w warsztacie w Legnicy.",
  alternates: { canonical: "/uslugi/sklad-opon" },
};

export default function SkladOponPage() {
  return (
    <main id="tresc">
      <section className="k-pagehero k-pagehero--photo k-dark" aria-labelledby="h1">
        <Image
          src="/img/sklad-opon.webp"
          alt="Regały z oponami opisanymi zawieszkami, w tle bordowy klasyk"
          width={2000}
          height={1143}
          sizes="100vw"
          priority
          className="k-hero__bg"
          style={{ objectPosition: "70% 45%" }}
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
            <li aria-current="page">Skład opon</li>
          </ol>
          <div className="k-pagehero__grid" style={{ alignItems: "center" }}>
            <div>
              <p className="k-eyebrow">Usługa 10 · przechowanie opon i&nbsp;kół</p>
              <h1 id="h1" className="k-h1" style={{ marginTop: "22px" }}>
                Skład opon <br className="k-br" />
                <em>w&nbsp;Legnicy</em>
              </h1>
              <p className="k-lead">
                Nie masz gdzie trzymać drugiego kompletu? Przechowamy Twoje opony albo całe koła do następnego sezonu
                i&nbsp;założymy je, kiedy przyjdzie pora.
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
              <p className="k-eyebrow">Jak to działa</p>
              <h2 id="zak-h" className="k-h2">
                Opony czekają <br className="k-br" />
                <em>na swój sezon</em>
              </h2>
            </div>
            <p>
              Przyjmujemy opony i&nbsp;koła z&nbsp;aut osobowych i&nbsp;dostawczych. Wszystko w&nbsp;jednym miejscu,
              razem z&nbsp;wymianą.
            </p>
          </div>
          <div className="k-g3">
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-tire" />
                  </svg>
                </span>
                <span className="k-tag__code">01</span>
              </div>
              <h3 className="k-h3">Opony albo całe koła</h3>
              <p>Przyjmujemy same opony i&nbsp;komplety kół na felgach stalowych lub aluminiowych.</p>
            </article>
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-drop" />
                  </svg>
                </span>
                <span className="k-tag__code">02</span>
              </div>
              <h3 className="k-h3">Mycie i&nbsp;opis</h3>
              <p>Każdy komplet myjemy i&nbsp;oznaczamy Twoim nazwiskiem oraz numerem rejestracyjnym.</p>
            </article>
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-eye" />
                  </svg>
                </span>
                <span className="k-tag__code">03</span>
              </div>
              <h3 className="k-h3">Kontrola stanu</h3>
              <p>
                Sprawdzamy bieżnik, wiek i&nbsp;uszkodzenia. Jeśli opona się kończy, wiesz o&nbsp;tym przed sezonem.
              </p>
            </article>
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-shield" />
                  </svg>
                </span>
                <span className="k-tag__code">04</span>
              </div>
              <h3 className="k-h3">Sucha hala</h3>
              <p>Opony leżą w&nbsp;suchym, zacienionym pomieszczeniu, z&nbsp;dala od słońca i&nbsp;mrozu.</p>
            </article>
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-clock" />
                  </svg>
                </span>
                <span className="k-tag__code">05</span>
              </div>
              <h3 className="k-h3">Przypomnienie przed sezonem</h3>
              <p>Gdy zbliża się pora wymiany, dostajesz SMS z&nbsp;propozycją terminu.</p>
            </article>
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-cog" />
                  </svg>
                </span>
                <span className="k-tag__code">06</span>
              </div>
              <h3 className="k-h3">Wymiana przy odbiorze</h3>
              <p>Przyjeżdżasz na umówioną godzinę, a&nbsp;Twój komplet już czeka przy stanowisku.</p>
            </article>
          </div>
        </div>
      </section>
      <section id="umow" className="k-sec k-lo" aria-labelledby="umow-h">
        <div className="k-wrap k-split k-split--75" style={{ alignItems: "start" }}>
          <div>
            <p className="k-eyebrow">Jak się umówić</p>
            <h2 id="umow-h" className="k-h2" style={{ marginTop: "20px" }}>
              Zostaw <em>opony u&nbsp;nas</em>
            </h2>
            <p className="k-lead k-muted" style={{ marginTop: "20px", marginBottom: "32px" }}>
              Zadzwoń albo napisz: podaj rozmiar opon i&nbsp;to, czy zostawiasz same opony, czy całe koła.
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
                <span>Opony możesz zostawić od razu przy wymianie sezonowej.</span>
              </li>
              <li>
                <svg className="k-ic" aria-hidden="true">
                  <use href="#i-check" />
                </svg>
                <span>Przy odbiorze dostajesz potwierdzenie z&nbsp;opisem kompletu.</span>
              </li>
              <li>
                <svg className="k-ic" aria-hidden="true">
                  <use href="#i-check" />
                </svg>
                <span>Dzień przed wizytą dostaniesz SMS z&nbsp;przypomnieniem.</span>
              </li>
            </ul>
          </aside>
        </div>
      </section>
      <section className="k-cta k-red" aria-labelledby="cta-h">
        <div className="k-wrap k-cta__in">
          <div>
            <h2 id="cta-h" className="k-h2" style={{ color: "var(--k-cream-hi)" }}>
              Brakuje miejsca w&nbsp;garażu? <br className="k-br" />
              Zostaw opony u&nbsp;nas.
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
