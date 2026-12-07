import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Wynajem kanału",
  description:
    "Stanowisko z kanałem, oświetleniem i narzędziami wynajmowane na godziny. Napraw auto samodzielnie w Legnicy.",
  alternates: { canonical: "/wynajem-kanalu" },
};

export default function WynajemKanaluPage() {
  return (
    <main id="tresc">
      <section className="k-pagehero k-pagehero--photo k-dark" aria-labelledby="h1">
        <Image
          src="/img/kanal-mechanik.webp"
          alt="Mechanik stoi w oświetlonym kanale pod bordowym klasykiem"
          width={2000}
          height={1125}
          sizes="100vw"
          priority
          className="k-hero__bg"
          style={{ objectPosition: "55% 22%" }}
        />{" "}
        <span className="k-photo__tag">Zdjęcie poglądowe</span>
        <div className="k-wrap">
          <ol className="k-crumbs" aria-label="Okruszki">
            <li>
              <Link href="/">Strona główna</Link>
            </li>
            <li aria-current="page">Wynajem kanału</li>
          </ol>
          <div className="k-pagehero__grid" style={{ alignItems: "center" }}>
            <div>
              <p className="k-eyebrow">Warsztat samoobsługowy · Legnica</p>
              <h1 id="h1" className="k-h1" style={{ marginTop: "22px" }}>
                Wynajem kanału <br className="k-br" />
                <em>do własnych napraw</em>
              </h1>
              <p className="k-lead">
                Wynajmij stanowisko z&nbsp;kanałem, oświetleniem i&nbsp;narzędziami na godziny. Naprawiasz sam,
                a&nbsp;gdy utkniesz, mechanik z&nbsp;warsztatu podpowie albo przejmie robotę.
              </p>
              <div className="k-btns">
                <a className="k-btn" href={site.telHref}>
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-phone" />
                  </svg>
                  Zadzwoń, by zarezerwować
                </a>
                <a className="k-btn k-btn--ghost" href="#rezerwacja">
                  Jak zarezerwować
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="k-sec k-lo" aria-labelledby="st-h">
        <div className="k-wrap k-split k-split--57" style={{ alignItems: "center" }}>
          <figure className="k-photo k-photo--chamfer" style={{ aspectRatio: "4/3" }}>
            <Image
              src="/img/kanal-pusty.webp"
              alt="Pusty kanał z oświetleniem LED, schodkami i żółtymi krawędziami, obok czerwony wózek z narzędziami i zwijacz sprężonego powietrza, na końcu bordowy klasyk"
              width={2000}
              height={2000}
              sizes="(max-width: 900px) 100vw, 50vw"
              style={{ objectPosition: "50% 62%" }}
            />{" "}
            <span className="k-photo__tag">Zdjęcie poglądowe</span>
          </figure>
          <div>
            <p className="k-eyebrow">Stanowiska</p>
            <h2 id="st-h" className="k-h2" style={{ marginTop: "20px" }}>
              Co dostajesz <br className="k-br" />
              <em>na stanowisku</em>
            </h2>
            <dl className="k-spec" style={{ marginTop: "28px" }}>
              <dt>Stanowiska</dt>
              <dd>2&nbsp;kanały do wynajęcia</dd>
              <dt>Kanał</dt>
              <dd>6,0&nbsp;×&nbsp;0,8&nbsp;×&nbsp;1,6&nbsp;m (dł. × szer. × głęb.)</dd>
              <dt>Podnośnik</dt>
              <dd>kanałowy, do 2,5&nbsp;t</dd>
              <dt>Maks. auto</dt>
              <dd>3,5&nbsp;t, wysokość 2,8&nbsp;m (wjedzie typowy bus)</dd>
              <dt>Wyposażenie</dt>
              <dd>oświetlenie LED, sprężone powietrze, gniazda 230&nbsp;V</dd>
              <dt>Zimą</dt>
              <dd>ogrzewana hala, min. 16&nbsp;°C</dd>
            </dl>
          </div>
        </div>
      </section>
      <section id="rezerwacja" className="k-sec k-lo" aria-labelledby="rez-h">
        <div className="k-wrap k-split k-split--75" style={{ alignItems: "start" }}>
          <div>
            <p className="k-eyebrow">Jak zarezerwować</p>
            <h2 id="rez-h" className="k-h2" style={{ marginTop: "20px" }}>
              Zarezerwuj <br className="k-br" />
              <em>telefonicznie</em>
            </h2>
            <p className="k-lead k-muted" style={{ marginTop: "20px", marginBottom: "32px" }}>
              Rezerwacji online jeszcze nie prowadzimy. Zadzwoń albo napisz, ustalimy termin i&nbsp;potwierdzimy go
              SMS-em.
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
                  <use href="#i-clock" />
                </svg>
              </span>
              <span className="k-tag__code">Jak to działa</span>
            </div>
            <ol className="k-checks" style={{ marginTop: "4px" }}>
              <li>
                <span className="k-mono" style={{ color: "var(--k-accent)", minWidth: "28px" }}>
                  01
                </span>
                <span>Dzwonisz albo piszesz i&nbsp;ustalamy termin.</span>
              </li>
              <li>
                <span className="k-mono" style={{ color: "var(--k-accent)", minWidth: "28px" }}>
                  02
                </span>
                <span>Dostajesz SMS z&nbsp;potwierdzeniem.</span>
              </li>
              <li>
                <span className="k-mono" style={{ color: "var(--k-accent)", minWidth: "28px" }}>
                  03
                </span>
                <span>Na miejscu krótki instruktaż.</span>
              </li>
              <li>
                <span className="k-mono" style={{ color: "var(--k-accent)", minWidth: "28px" }}>
                  04
                </span>
                <span>Naprawiasz. Mechanik na wezwanie.</span>
              </li>
              <li>
                <span className="k-mono" style={{ color: "var(--k-accent)", minWidth: "28px" }}>
                  05
                </span>
                <span>Płacisz za faktyczny czas.</span>
              </li>
            </ol>
            <p className="k-small" style={{ marginTop: "18px", color: "var(--k-muted)" }}>
              Bezpłatne odwołanie do 12&nbsp;h przed terminem.
            </p>
          </aside>
        </div>
      </section>
      <section className="k-cta k-red" aria-labelledby="cta-h">
        <div className="k-wrap k-cta__in">
          <div>
            <h2 id="cta-h" className="k-h2" style={{ color: "var(--k-cream-hi)" }}>
              Naprawiasz sam? <br className="k-br" />
              Kanał czeka.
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
