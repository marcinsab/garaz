import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mechanika silnika",
  description:
    "Rozrząd, uszczelki, turbosprężarki, wtryski i układ chłodzenia. Naprawy silników w Auto-Serwisie Kuczak w Legnicy.",
  alternates: { canonical: "/uslugi/mechanika-silnika" },
};

export default function MechanikaPage() {
  return (
    <main id="tresc">
      <section className="k-pagehero k-pagehero--photo k-dark" aria-labelledby="h1">
        <Image
          src="/img/klasyk-otwarta-maska.webp"
          alt="Bordowe klasyczne coupe z podniesioną maską i otwartymi drzwiami, widoczny silnik"
          width={1536}
          height={864}
          sizes="100vw"
          priority
          className="k-hero__bg"
          style={{ objectPosition: "50% 50%", transform: "translateX(8%) scaleX(-1)" }}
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
            <li aria-current="page">Mechanika silnika</li>
          </ol>
          <div className="k-pagehero__grid" style={{ alignItems: "center" }}>
            <div>
              <p className="k-eyebrow">Usługa 02 · przyjęcie auta całą dobę</p>
              <h1 id="h1" className="k-h1" style={{ marginTop: "22px" }}>
                Mechanika silnika <br className="k-br" />
                <em>w&nbsp;Legnicy</em>
              </h1>
              <p className="k-lead">
                Rozrząd, uszczelki, turbosprężarki, wtryski i&nbsp;układ chłodzenia. Najpierw sprawdzamy, co naprawdę
                jest zepsute, potem dostajesz kosztorys i&nbsp;dopiero wtedy naprawiamy.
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
                <em>przy silniku</em>
              </h2>
            </div>
            <p>
              Benzyna, diesel i&nbsp;hybrydy, auta osobowe i&nbsp;dostawcze do 3,5&nbsp;t. Części z&nbsp;fakturą,
              oryginał na życzenie.
            </p>
          </div>
          <div className="k-g3">
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-cog" />
                  </svg>
                </span>
                <span className="k-tag__code">01</span>
              </div>
              <h3 className="k-h3">Rozrząd</h3>
              <p>Pasek lub łańcuch, napinacze, rolki i&nbsp;pompa wody w&nbsp;jednym zestawie.</p>
            </article>
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-alert" />
                  </svg>
                </span>
                <span className="k-tag__code">02</span>
              </div>
              <h3 className="k-h3">Uszczelka pod głowicą</h3>
              <p>Biały dym, ubytek płynu, olej w&nbsp;zbiorniczku. Z&nbsp;planowaniem głowicy.</p>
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
              <h3 className="k-h3">Turbosprężarka</h3>
              <p>Spadek mocy, gwizd, niebieski dym. Regeneracja albo wymiana.</p>
            </article>
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-bolt" />
                  </svg>
                </span>
                <span className="k-tag__code">04</span>
              </div>
              <h3 className="k-h3">Wtryski i&nbsp;paliwo</h3>
              <p>Nierówna praca, trudny rozruch, wyższe spalanie. Test i&nbsp;regeneracja wtrysków.</p>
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
              <h3 className="k-h3">Układ chłodzenia</h3>
              <p>Chłodnica, termostat, pompa wody i&nbsp;przewody. Silnik przestaje się grzać.</p>
            </article>
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-drop" />
                  </svg>
                </span>
                <span className="k-tag__code">06</span>
              </div>
              <h3 className="k-h3">Wycieki oleju</h3>
              <p>Uszczelki pokrywy zaworów i&nbsp;miski, simmeringi. Koniec plam pod autem.</p>
            </article>
          </div>
        </div>
      </section>
      <section id="umow" className="k-sec k-lo" aria-labelledby="umow-h">
        <div className="k-wrap k-split k-split--75" style={{ alignItems: "start" }}>
          <div>
            <p className="k-eyebrow">Jak się umówić</p>
            <h2 id="umow-h" className="k-h2" style={{ marginTop: "20px" }}>
              Umów <em>naprawę</em>
            </h2>
            <p className="k-lead k-muted" style={{ marginTop: "20px", marginBottom: "32px" }}>
              Zadzwoń albo napisz: podaj markę, model, przebieg i&nbsp;objawy, a&nbsp;ustalimy termin.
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
                <span>Rozrząd wymieniaj zgodnie z&nbsp;przebiegiem z&nbsp;książki serwisowej.</span>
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
                <span>Zużyte części oddajemy do wglądu.</span>
              </li>
            </ul>
          </aside>
        </div>
      </section>
      <section className="k-cta k-red" aria-labelledby="cta-h">
        <div className="k-wrap k-cta__in">
          <div>
            <h2 id="cta-h" className="k-h2" style={{ color: "var(--k-cream-hi)" }}>
              Silnik niepokoi? <br className="k-br" />
              Zadzwoń.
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
