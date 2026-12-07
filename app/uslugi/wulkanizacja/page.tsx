import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Wulkanizacja",
  description: "Wymiana i wyważanie kół, naprawa opon i sezonowa zmiana ogumienia w Legnicy.",
  alternates: { canonical: "/uslugi/wulkanizacja" },
};

export default function WulkanizacjaPage() {
  return (
    <main id="tresc">
      <section className="k-pagehero k-pagehero--photo k-dark" aria-labelledby="h1">
        <Image
          src="/img/hero-wulkanizacja.webp"
          alt="Mechanik przy wyważarce zdejmuje koło z bordowego klasyka na podnośniku"
          width={2000}
          height={1143}
          sizes="100vw"
          priority
          className="k-hero__bg"
          style={{ objectPosition: "78% 50%" }}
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
            <li aria-current="page">Wulkanizacja</li>
          </ol>
          <div className="k-pagehero__grid" style={{ alignItems: "center" }}>
            <div>
              <p className="k-eyebrow">Usługa 09 · opony i&nbsp;koła</p>
              <h1 id="h1" className="k-h1" style={{ marginTop: "22px" }}>
                Wulkanizacja <br className="k-br" />
                <em>w&nbsp;Legnicy</em>
              </h1>
              <p className="k-lead">
                Wymiana sezonowa, wyważanie i&nbsp;naprawa opon w&nbsp;autach osobowych i&nbsp;dostawczych. Opony możesz
                od razu zostawić w&nbsp;naszym składzie do następnego sezonu.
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
                Co robimy <br className="k-br" />
                <em>przy kołach</em>
              </h2>
            </div>
            <p>
              Felgi stalowe i&nbsp;aluminiowe, opony letnie, zimowe i&nbsp;całoroczne. Drobne prace przy kołach robimy
              na poczekaniu.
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
              <h3 className="k-h3">Wymiana sezonowa</h3>
              <p>Zdjęcie, montaż i&nbsp;wyważenie kompletu opon albo przełożenie całych kół.</p>
            </article>
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-gauge" />
                  </svg>
                </span>
                <span className="k-tag__code">02</span>
              </div>
              <h3 className="k-h3">Wyważanie kół</h3>
              <p>Koniec drgań na kierownicy. Wyważamy koła stalowe i&nbsp;aluminiowe.</p>
            </article>
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-alert" />
                  </svg>
                </span>
                <span className="k-tag__code">03</span>
              </div>
              <h3 className="k-h3">Naprawa opony</h3>
              <p>Gwóźdź albo wkręt w&nbsp;bieżniku? Sprawdzamy, czy oponę da się bezpiecznie naprawić.</p>
            </article>
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-car" />
                  </svg>
                </span>
                <span className="k-tag__code">04</span>
              </div>
              <h3 className="k-h3">Nowe opony</h3>
              <p>Pomagamy dobrać rozmiar i&nbsp;model do auta i&nbsp;stylu jazdy, zamawiamy i&nbsp;montujemy.</p>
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
              <h3 className="k-h3">Czujniki ciśnienia</h3>
              <p>Kontrola i&nbsp;obsługa czujników TPMS przy każdej wymianie opon.</p>
            </article>
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-key" />
                  </svg>
                </span>
                <span className="k-tag__code">06</span>
              </div>
              <h3 className="k-h3">Skład opon</h3>
              <p>Zdjęte opony zostają u&nbsp;nas: umyte, opisane i&nbsp;gotowe na następny sezon.</p>
            </article>
          </div>
        </div>
      </section>
      <section id="umow" className="k-sec k-lo" aria-labelledby="umow-h">
        <div className="k-wrap k-split k-split--75" style={{ alignItems: "start" }}>
          <div>
            <p className="k-eyebrow">Jak się umówić</p>
            <h2 id="umow-h" className="k-h2" style={{ marginTop: "20px" }}>
              Umów <em>wymianę opon</em>
            </h2>
            <p className="k-lead k-muted" style={{ marginTop: "20px", marginBottom: "32px" }}>
              Zadzwoń albo napisz: podaj markę auta, rozmiar opon i&nbsp;termin, który Ci pasuje.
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
                <span>W&nbsp;sezonie terminy szybko znikają, więc umów się wcześniej.</span>
              </li>
              <li>
                <svg className="k-ic" aria-hidden="true">
                  <use href="#i-check" />
                </svg>
                <span>Dzień przed wizytą dostaniesz SMS z&nbsp;przypomnieniem.</span>
              </li>
              <li>
                <svg className="k-ic" aria-hidden="true">
                  <use href="#i-check" />
                </svg>
                <span>Wymianę opon połącz z&nbsp;olejem albo hamulcami: w&nbsp;pakiecie wycenimy to korzystniej.</span>
              </li>
            </ul>
          </aside>
        </div>
      </section>
      <section className="k-cta k-red" aria-labelledby="cta-h">
        <div className="k-wrap k-cta__in">
          <div>
            <h2 id="cta-h" className="k-h2" style={{ color: "var(--k-cream-hi)" }}>
              Sezon się zmienia? <br className="k-br" />
              Umów wymianę opon.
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
