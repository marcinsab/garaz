import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt i dojazd",
  description:
    "Zadzwoń, napisz albo przyjedź: ul. Przemysłowa 12, Legnica. Auto-Serwis Kuczak czynny 24 h, 7 dni w tygodniu.",
  alternates: { canonical: "/kontakt" },
};

export default function KontaktPage() {
  return (
    <main id="tresc">
      <section className="k-pagehero k-pagehero--photo k-dark" aria-labelledby="h1">
        <Image
          src="/img/hero-kontakt.webp"
          alt="Hala warsztatu z podnośnikami i czerwonymi szafkami narzędziowymi"
          width={2000}
          height={1125}
          sizes="100vw"
          priority
          className="k-hero__bg"
          style={{ objectPosition: "60% 40%" }}
        />
        <span className="k-photo__tag">Zdjęcie poglądowe</span>
        <div className="k-wrap">
          <ol className="k-crumbs" aria-label="Okruszki">
            <li>
              <Link href="/">Strona główna</Link>
            </li>
            <li aria-current="page">Kontakt</li>
          </ol>
          <div className="k-pagehero__grid" style={{ alignItems: "center" }}>
            <div>
              <p className="k-eyebrow">Kontakt i&nbsp;dojazd</p>
              <h1 id="h1" className="k-h1" style={{ marginTop: "22px" }}>
                Zadzwoń, napisz <br className="k-br" />
                <em>albo przyjedź</em>
              </h1>
              <p className="k-lead">
                Telefon alarmowy odbieramy całą dobę. Formularz wypełnisz w&nbsp;minutę, a&nbsp;my oddzwonimy
                z&nbsp;terminem.
              </p>
              <div className="k-btns">
                <a className="k-btn" href={site.telHref}>
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-phone" />
                  </svg>
                  Zadzwoń 24h
                </a>
                <a className="k-btn k-btn--ghost" href="#formularz">
                  Wypełnij formularz
                </a>
              </div>
            </div>
            <div className="k-contact">
              <a href={site.telHref}>
                <span className="k-mono">Telefon 24&nbsp;h</span>
                <b style={{ fontSize: "26px" }}>{site.phone}</b>
              </a>
              <a href={site.mailHref}>
                <span className="k-mono">E-mail</span>
                <b style={{ fontSize: "26px" }}>{site.email}</b>
              </a>
              <a href="#dojazd">
                <span className="k-mono">Adres</span>
                <b style={{ fontSize: "26px" }}>ul.&nbsp;Przemysłowa&nbsp;12</b>
              </a>
            </div>
          </div>
        </div>
      </section>
      <section id="dojazd" className="k-sec" aria-labelledby="doj-h">
        <div className="k-wrap k-split" style={{ alignItems: "stretch" }}>
          <div>
            <p className="k-eyebrow">Godziny i&nbsp;dojazd</p>
            <h2 id="doj-h" className="k-h2" style={{ marginTop: "20px" }}>
              Kiedy i&nbsp;<em>gdzie</em>
            </h2>
            <table className="k-hours" style={{ marginTop: "28px" }}>
              <tbody>
                <tr>
                  <th scope="row">Telefon alarmowy</th>
                  <td>Całą dobę</td>
                </tr>
                <tr>
                  <th scope="row">Przyjęcie aut</th>
                  <td>Całą dobę</td>
                </tr>
                <tr>
                  <th scope="row">Biuro</th>
                  <td>Pn–pt 7:00–19:00 · sob 8:00–14:00</td>
                </tr>
                <tr>
                  <th scope="row">Kanały do wynajęcia</th>
                  <td>Całą dobę, po uzgodnieniu telefonicznym</td>
                </tr>
                <tr>
                  <th scope="row">Wydanie auta zastępczego</th>
                  <td>Całą dobę</td>
                </tr>
              </tbody>
            </table>
            <p className="k-lead" style={{ marginTop: "28px" }}>
              ul.&nbsp;Przemysłowa&nbsp;12, 59-220 Legnica
              <br />
              <span className="k-muted" style={{ fontSize: "16px" }}>
                Parking: bezpłatny, 12&nbsp;miejsc · wjazd dla busów: tak
              </span>
            </p>
            <p style={{ marginTop: "22px" }}>
              <a className="k-btn" href="https://maps.google.com/?q=Auto-Serwis+Kuczak+Legnica">
                <svg className="k-ic" aria-hidden="true">
                  <use href="#i-pin" />
                </svg>
                Wyznacz trasę
              </a>
            </p>
          </div>
          <div className="k-map" role="img" aria-label="Mapa dojazdu: Auto-Serwis Kuczak, ul. Przemysłowa 12, Legnica">
            <div className="k-map__road" />
            <div className="k-map__pin">
              <svg className="k-ic" aria-hidden="true">
                <use href="#i-pin" />
              </svg>
            </div>
            <div className="k-map__note">
              <span>Auto-Serwis Kuczak</span>
              <span>ul.&nbsp;Przemysłowa&nbsp;12 · 59-220 Legnica</span>
            </div>
          </div>
        </div>
      </section>
      <section id="formularz" className="k-sec k-lo" aria-labelledby="form-h">
        <div className="k-wrap k-split k-split--75" style={{ alignItems: "start" }}>
          <div>
            <p className="k-eyebrow">Formularz</p>
            <h2 id="form-h" className="k-h2" style={{ marginTop: "20px" }}>
              Napisz, <em>w&nbsp;czym pomóc</em>
            </h2>
            <p className="k-lead k-muted" style={{ marginTop: "20px", marginBottom: "32px" }}>
              Wpisz markę, rok i&nbsp;to, co się dzieje z&nbsp;autem. Im dokładniej opiszesz, tym szybciej wycenimy.
            </p>
            <ContactForm />
          </div>
          <aside className="k-tag k-tag--red" style={{ position: "sticky", top: "24px" }}>
            <div className="k-tag__top">
              <span className="k-tag__icon">
                <svg className="k-ic" aria-hidden="true">
                  <use href="#i-phone" />
                </svg>
              </span>
              <span className="k-tag__code">Pilne?</span>
            </div>
            <h3 className="k-h3">Wolisz zadzwonić?</h3>
            <p>Telefon odbieramy całą dobę. Przy awarii to najszybsza droga.</p>
            <a
              className="k-cta__phone"
              style={{ fontSize: "clamp(34px,3.6vw,52px)", marginTop: "18px" }}
              href={site.telHref}
            >
              {site.phone}
            </a>
          </aside>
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
            <a className="k-btn k-btn--light" href="#formularz">
              Napisz do nas
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
