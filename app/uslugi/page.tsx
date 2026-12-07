import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Usługi warsztatu",
  description:
    "Mechanika, diagnostyka, hamulce, zawieszenie, klimatyzacja, wulkanizacja i skład opon. Pełna lista usług Auto-Serwisu Kuczak w Legnicy.",
  alternates: { canonical: "/uslugi" },
};

export default function UslugiPage() {
  return (
    <main id="tresc">
      <section className="k-pagehero k-pagehero--photo k-dark" aria-labelledby="h1">
        <Image
          src="/img/hero-uslugi.webp"
          alt="Bordowy klasyk pod lampą w ciemnym warsztacie"
          width={2000}
          height={1125}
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
            <li aria-current="page">Usługi</li>
          </ol>
          <div className="k-pagehero__grid" style={{ alignItems: "center" }}>
            <div>
              <p className="k-eyebrow">Usługi</p>
              <h1 id="h1" className="k-h1" style={{ marginTop: "22px" }}>
                Co <em>naprawiamy</em>
              </h1>
              <p className="k-lead">
                Mechanika, diagnostyka i&nbsp;serwis aut osobowych i&nbsp;dostawczych, o&nbsp;każdej porze. Opisujemy
                zakres prac, a&nbsp;termin ustalisz telefonicznie.
              </p>
              <div className="k-btns">
                <a className="k-btn" href={site.telHref}>
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-phone" />
                  </svg>
                  Zadzwoń 24h
                </a>
                <Link className="k-btn k-btn--ghost" href="/kontakt">
                  Napisz do nas
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="k-sec" aria-labelledby="all-h">
        <div className="k-wrap">
          <div className="k-sechead">
            <div>
              <p className="k-eyebrow">Wszystkie usługi</p>
              <h2 id="all-h" className="k-h2">
                Wybierz <em>zakres prac</em>
              </h2>
            </div>
            <p>Czternaście kategorii prac. Nie widzisz swojej usterki? Zadzwoń, sprawdzimy, czy da się ją naprawić.</p>
          </div>
          <div className="k-g4">
            <Link className="k-tag k-svc" href="/uslugi/diagnostyka-komputerowa">
              <figure className="k-svc__img">
                <Image
                  src="/img/usluga-diagnostyka.jpg"
                  alt=""
                  width={1200}
                  height={1600}
                  sizes="(max-width: 680px) 100vw, (max-width: 1100px) 50vw, 25vw"
                />
                <span className="k-svc__code">01</span>
              </figure>
              <h3 className="k-h3">Diagnostyka komputerowa</h3>
              <p>Odczyt błędów i&nbsp;skan sterowników, zanim cokolwiek wymienimy.</p>
              <div className="k-tag__foot">
                <span className="k-link">
                  Szczegóły
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </div>
            </Link>{" "}
            <Link className="k-tag k-svc" href="/uslugi/mechanika-silnika">
              <figure className="k-svc__img">
                <Image
                  src="/img/usluga-mechanika.jpg"
                  alt=""
                  width={1600}
                  height={1600}
                  sizes="(max-width: 680px) 100vw, (max-width: 1100px) 50vw, 25vw"
                />
                <span className="k-svc__code">02</span>
              </figure>
              <h3 className="k-h3">Mechanika silnika</h3>
              <p>Rozrząd, uszczelki, turbosprężarki, wtryski i&nbsp;układ chłodzenia.</p>
              <div className="k-tag__foot">
                <span className="k-link">
                  Szczegóły
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </div>
            </Link>{" "}
            <Link className="k-tag k-svc" href="/kontakt">
              <figure className="k-svc__img">
                <Image
                  src="/img/usluga-sprzeglo.jpg"
                  alt=""
                  width={1400}
                  height={1050}
                  sizes="(max-width: 680px) 100vw, (max-width: 1100px) 50vw, 25vw"
                />
                <span className="k-svc__code">03</span>
              </figure>
              <h3 className="k-h3">Sprzęgła i&nbsp;skrzynie biegów</h3>
              <p>Sprzęgło, koło dwumasowe i&nbsp;naprawy skrzyń manualnych.</p>
              <div className="k-tag__foot">
                <span className="k-link">
                  Zapytaj o&nbsp;termin
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </div>
            </Link>{" "}
            <Link className="k-tag k-svc" href="/kontakt">
              <figure className="k-svc__img">
                <Image
                  src="/img/usluga-hamulce.jpg"
                  alt=""
                  width={1600}
                  height={1600}
                  sizes="(max-width: 680px) 100vw, (max-width: 1100px) 50vw, 25vw"
                />
                <span className="k-svc__code">04</span>
              </figure>
              <h3 className="k-h3">Hamulce</h3>
              <p>Klocki, tarcze, zaciski i&nbsp;płyn, z&nbsp;kontrolą całego układu.</p>
              <div className="k-tag__foot">
                <span className="k-link">
                  Zapytaj o&nbsp;termin
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </div>
            </Link>{" "}
            <Link className="k-tag k-svc" href="/kontakt">
              <figure className="k-svc__img">
                <Image
                  src="/img/usluga-zawieszenie.jpg"
                  alt=""
                  width={1400}
                  height={1050}
                  sizes="(max-width: 680px) 100vw, (max-width: 1100px) 50vw, 25vw"
                />
                <span className="k-svc__code">05</span>
              </figure>
              <h3 className="k-h3">Zawieszenie i&nbsp;geometria</h3>
              <p>Amortyzatory, wahacze, tuleje i&nbsp;ustawienie kół na końcu naprawy.</p>
              <div className="k-tag__foot">
                <span className="k-link">
                  Zapytaj o&nbsp;termin
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </div>
            </Link>{" "}
            <Link className="k-tag k-svc" href="/kontakt">
              <figure className="k-svc__img">
                <Image
                  src="/img/usluga-elektryka.jpg"
                  alt=""
                  width={1400}
                  height={1050}
                  sizes="(max-width: 680px) 100vw, (max-width: 1100px) 50vw, 25vw"
                />
                <span className="k-svc__code">06</span>
              </figure>
              <h3 className="k-h3">Elektryka i&nbsp;elektronika</h3>
              <p>Akumulator, alternator, rozrusznik, instalacja i&nbsp;sterowniki.</p>
              <div className="k-tag__foot">
                <span className="k-link">
                  Zapytaj o&nbsp;termin
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </div>
            </Link>{" "}
            <Link className="k-tag k-svc" href="/kontakt">
              <figure className="k-svc__img">
                <Image
                  src="/img/usluga-klimatyzacja.jpg"
                  alt=""
                  width={1400}
                  height={1050}
                  sizes="(max-width: 680px) 100vw, (max-width: 1100px) 50vw, 25vw"
                />
                <span className="k-svc__code">07</span>
              </figure>
              <h3 className="k-h3">Klimatyzacja</h3>
              <p>Napełnianie, test szczelności, odgrzybianie i&nbsp;filtr kabinowy.</p>
              <div className="k-tag__foot">
                <span className="k-link">
                  Zapytaj o&nbsp;termin
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </div>
            </Link>{" "}
            <Link className="k-tag k-svc" href="/kontakt">
              <figure className="k-svc__img">
                <Image
                  src="/img/usluga-przeglad.jpg"
                  alt=""
                  width={1400}
                  height={1050}
                  sizes="(max-width: 680px) 100vw, (max-width: 1100px) 50vw, 25vw"
                />
                <span className="k-svc__code">08</span>
              </figure>
              <h3 className="k-h3">Przeglądy i&nbsp;oleje</h3>
              <p>Olej wg normy producenta, filtry, płyny i&nbsp;przegląd przed zakupem auta.</p>
              <div className="k-tag__foot">
                <span className="k-link">
                  Zapytaj o&nbsp;termin
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </div>
            </Link>{" "}
            <Link className="k-tag k-svc" href="/uslugi/wulkanizacja">
              <figure className="k-svc__img">
                <Image
                  src="/img/usluga-wulkanizacja.webp"
                  alt=""
                  width={2000}
                  height={1143}
                  sizes="(max-width: 680px) 100vw, (max-width: 1100px) 50vw, 25vw"
                />
                <span className="k-svc__code">09</span>
              </figure>
              <h3 className="k-h3">Wulkanizacja</h3>
              <p>Wymiana, wyważanie i&nbsp;naprawa opon. Felgi do 20&nbsp;cali.</p>
              <div className="k-tag__foot">
                <span className="k-link">
                  Szczegóły
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </div>
            </Link>{" "}
            <Link className="k-tag k-svc" href="/uslugi/sklad-opon">
              <figure className="k-svc__img">
                <Image
                  src="/img/sklad-opon.webp"
                  alt=""
                  width={2000}
                  height={1143}
                  sizes="(max-width: 680px) 100vw, (max-width: 1100px) 50vw, 25vw"
                />
                <span className="k-svc__code">10</span>
              </figure>
              <h3 className="k-h3">Skład opon</h3>
              <p>Przechowanie opon i&nbsp;kół między sezonami, z&nbsp;myciem i&nbsp;kontrolą stanu.</p>
              <div className="k-tag__foot">
                <span className="k-link">
                  Szczegóły
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </div>
            </Link>{" "}
            <Link className="k-tag k-svc" href="/kontakt">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-exhaust" />
                  </svg>
                </span>
                <span className="k-tag__code">11</span>
              </div>
              <h3 className="k-h3">Wydech i&nbsp;DPF</h3>
              <p>Tłumiki, katalizatory, DPF/FAP, EGR i&nbsp;sondy lambda.</p>
              <div className="k-tag__foot">
                <span className="k-link">
                  Zapytaj o&nbsp;termin
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </div>
            </Link>{" "}
            <Link className="k-tag k-svc" href="/mobilny-mechanik">
              <figure className="k-svc__img">
                <Image
                  src="/img/mobilny-mechanik.webp"
                  alt=""
                  width={2000}
                  height={1143}
                  sizes="(max-width: 680px) 100vw, (max-width: 1100px) 50vw, 25vw"
                />
                <span className="k-svc__code">12</span>
              </figure>
              <h3 className="k-h3">Mobilny mechanik</h3>
              <p>Mechanik przyjeżdża do Ciebie: rozruch, koło, diagnostyka i&nbsp;drobne naprawy na miejscu.</p>
              <div className="k-tag__foot">
                <span className="k-link">
                  Szczegóły
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </div>
            </Link>{" "}
            <Link className="k-tag k-tag--red k-svc" href="/serwis-24h">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-clock" />
                  </svg>
                </span>
                <span className="k-tag__code">13 · 24h</span>
              </div>
              <h3 className="k-h3">Serwis 24h</h3>
              <p>Awaria w&nbsp;nocy albo w&nbsp;święto? Przyjmiemy auto o&nbsp;każdej porze.</p>
              <div className="k-tag__foot">
                <span className="k-link">
                  Jak działamy w&nbsp;nocy
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </div>
            </Link>{" "}
            <Link className="k-tag k-tag--ink k-svc" href="/wynajem-kanalu">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-pit" />
                  </svg>
                </span>
                <span className="k-tag__code">14 · sam</span>
              </div>
              <h3 className="k-h3">Wynajem kanału</h3>
              <p>Naprawiasz sam? Wynajmij stanowisko z&nbsp;narzędziami.</p>
              <div className="k-tag__foot">
                <span className="k-link">
                  Szczegóły
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>
      <section className="k-cta k-red" aria-labelledby="cta-h">
        <div className="k-wrap k-cta__in">
          <div>
            <h2 id="cta-h" className="k-h2" style={{ color: "var(--k-cream-hi)" }}>
              Nie wiesz, od czego zacząć? <br className="k-br" />
              Zadzwoń.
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
