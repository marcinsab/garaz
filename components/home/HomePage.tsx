import Image from "next/image";
import Link from "next/link";
import { NowClock } from "@/components/NowClock";
import { site } from "@/lib/site";

/** Strona główna. `offer` to sekcja „wycena bezpłatna + pakiet napraw” w wybranym wariancie. */
export function HomePage({ offer }: { offer: React.ReactNode }) {
  return (
    <main id="tresc">
      <section className="k-hero k-hero--photo k-dark" aria-labelledby="h1">
        <Image
          src="/img/hero-klasyk-podnosnik.webp"
          alt="Bordowy klasyk na podnośniku w warsztacie, widać sprężynę, tarczę hamulcową i wydech"
          width={2000}
          height={1116}
          sizes="100vw"
          priority
          className="k-hero__bg k-hero__bg--flip"
          style={{ objectPosition: "4% 38%" }}
        />
        <div className="k-wrap">
          <div className="k-hero__text">
            <p className="k-live">
              <i />
              Teraz <NowClock /> · czynne
            </p>{" "}
            <p className="k-eyebrow" style={{ marginTop: "22px" }}>
              Auto-Serwis Kuczak · Legnica
            </p>
            <h1 id="h1" className="k-display" style={{ marginTop: "24px" }}>
              Czynni
              <br />
              <em>
                24&nbsp;h&nbsp;
                <br />
              </em>
              na dobę.
            </h1>
            <p className="k-lead">
              Awaria o&nbsp;trzeciej w&nbsp;nocy? Dzwoń. Na czas naprawy dostajesz auto zastępcze, a&nbsp;jeśli wolisz
              naprawić samemu&nbsp;— wynajmiesz u&nbsp;nas kanał z&nbsp;narzędziami.
            </p>
            <div className="k-btns">
              <a className="k-btn" href={site.telHref}>
                <svg className="k-ic" aria-hidden="true">
                  <use href="#i-phone" />
                </svg>
                Zadzwoń 24h
              </a>{" "}
              <Link className="k-btn k-btn--ghost" href="/kontakt">
                Napisz do nas
              </Link>
            </div>
            <ul className="k-hero__proof">
              <li>
                <svg className="k-ic" aria-hidden="true">
                  <use href="#i-check" />
                </svg>
                Kosztorys przed naprawą
              </li>
              <li>
                <svg className="k-ic" aria-hidden="true">
                  <use href="#i-check" />
                </svg>
                Zużyte części do wglądu
              </li>
              <li>
                <svg className="k-ic" aria-hidden="true">
                  <use href="#i-check" />
                </svg>
                Wycena bezpłatna
              </li>
            </ul>
          </div>
        </div>
        <span className="k-photo__tag">Zdjęcie poglądowe</span>
      </section>
      <section className="k-usps k-usps--compact" aria-labelledby="usp-h">
        <div className="k-wrap">
          <h2 id="usp-h" className="k-sr">
            Co nas wyróżnia
          </h2>
          <div className="k-g4">
            <Link className="k-tag k-tag--red" href="/serwis-24h">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-moon" />
                  </svg>
                </span>
                <span className="k-tag__code">01 · 24/7</span>
              </div>
              <h3 className="k-h3">Czynne całą dobę</h3>
              <p>
                Awaria o&nbsp;drugiej w&nbsp;nocy albo w&nbsp;niedzielne popołudnie? Dzwoń o&nbsp;każdej porze.
                Przyjmiemy auto i&nbsp;zaczniemy od diagnozy.
              </p>
              <div className="k-tag__foot">
                <span className="k-link">
                  Jak działamy w&nbsp;nocy
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </div>
            </Link>{" "}
            <Link className="k-tag" href="/kontakt">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-key" />
                  </svg>
                </span>
                <span className="k-tag__code">02 · Zastępcze</span>
              </div>
              <h3 className="k-h3">Auto zastępcze na czas naprawy</h3>
              <p>
                Jeździsz dalej, zanim my skończymy. Kluczyki dostajesz przy przyjęciu auta, bez szukania wypożyczalni.
              </p>
              <div className="k-tag__foot">
                <span className="k-link">
                  Zapytaj o&nbsp;auto
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </div>
            </Link>{" "}
            <Link className="k-tag" href="/wynajem-kanalu">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-pit" />
                  </svg>
                </span>
                <span className="k-tag__code">03 · Samodzielnie</span>
              </div>
              <h3 className="k-h3">Kanał do własnych napraw</h3>
              <p>
                Naprawiasz sam? Wynajmij stanowisko z&nbsp;kanałem i&nbsp;narzędziami. Gdy utkniesz, mechanik podpowie.
              </p>
              <div className="k-tag__foot">
                <span className="k-link">
                  Szczegóły
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </div>
            </Link>{" "}
            <Link className="k-tag" href="/o-nas">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-shield" />
                  </svg>
                </span>
                <span className="k-tag__code">04 · Jakość</span>
              </div>
              <h3 className="k-h3">Jakość, którą sprawdzisz</h3>
              <p>
                Kosztorys przed naprawą, zużyte części do wglądu i&nbsp;karta zlecenia z&nbsp;gwarancją na wykonaną
                pracę.
              </p>
              <div className="k-tag__foot">
                <span className="k-link">
                  Nasze standardy
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </div>
            </Link>
          </div>
          <div className="k-g4" style={{ marginTop: "var(--k-gap)" }}>
            <Link className="k-tag" href="/uslugi/wulkanizacja">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-tire" />
                  </svg>
                </span>
                <span className="k-tag__code">05 · Opony</span>
              </div>
              <h3 className="k-h3">Wulkanizacja</h3>
              <p>Wymiana sezonowa, wyważanie i&nbsp;naprawa opon. Felgi stalowe i&nbsp;aluminiowe.</p>
              <div className="k-tag__foot">
                <span className="k-link">
                  Szczegóły
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </div>
            </Link>{" "}
            <Link className="k-tag" href="/uslugi/sklad-opon">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-stack" />
                  </svg>
                </span>
                <span className="k-tag__code">06 · Skład</span>
              </div>
              <h3 className="k-h3">Skład opon</h3>
              <p>Przechowamy Twoje opony albo całe koła do następnego sezonu. Umyte, opisane i&nbsp;sprawdzone.</p>
              <div className="k-tag__foot">
                <span className="k-link">
                  Szczegóły
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </div>
            </Link>{" "}
            <Link className="k-tag" href="/mobilny-mechanik">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-truck" />
                  </svg>
                </span>
                <span className="k-tag__code">07 · Dojazd</span>
              </div>
              <h3 className="k-h3">Mobilny mechanik</h3>
              <p>Auto nie odpala albo stoi pod domem? Mechanik przyjedzie do Ciebie z&nbsp;narzędziami.</p>
              <div className="k-tag__foot">
                <span className="k-link">
                  Szczegóły
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </div>
            </Link>
            <article className="k-tag">
              <div className="k-tag__top">
                <span className="k-tag__icon">
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-sms" />
                  </svg>
                </span>
                <span className="k-tag__code">08 · Wygodnie</span>
              </div>
              <h3 className="k-h3">Szybkie wizyty i&nbsp;SMS z&nbsp;przypomnieniem</h3>
              <p>
                Olej, żarówkę czy klocki robimy na poczekaniu. Dzień przed umówioną wizytą dostajesz SMS
                z&nbsp;terminem.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="k-brands" aria-labelledby="br-h">
        <div className="k-wrap k-brands__in">
          <h2 id="br-h" className="k-mono">
            Serwisujemy marki
          </h2>
          <ul>
            <li>Volkswagen</li>
            <li>Audi</li>
            <li>Škoda</li>
            <li>Seat</li>
            <li>BMW</li>
            <li>Mercedes</li>
            <li>Opel</li>
            <li>Ford</li>
            <li>Toyota</li>
            <li>Renault</li>
            <li>Peugeot</li>
            <li>Citroën</li>
            <li>Kia</li>
            <li>Hyundai</li>
            <li>Fiat</li>
            <li>i&nbsp;inne</li>
          </ul>
        </div>
      </section>
      <section className="k-sec k-dark k-hot" aria-labelledby="map-h">
        <div className="k-wrap">
          <div className="k-sechead">
            <div>
              <p className="k-eyebrow">Mapa usterek</p>
              <h2 id="map-h" className="k-h2">
                Wybierz, <br className="k-br" />
                <em>co nie działa</em>
              </h2>
            </div>
            <p>
              Kliknij miejsce na aucie, a&nbsp;przejdziesz do usługi z&nbsp;zakresem prac. Klasyk czy codzienne auto,
              sprawdzamy tak samo dokładnie.
            </p>
          </div>
          <input className="k-hot__in" type="radio" name="k-hot" id="map-b" defaultChecked />{" "}
          <input className="k-hot__in" type="radio" name="k-hot" id="map-a" />
          <div className="k-hot__tabs" aria-label="Widok auta">
            <label htmlFor="map-b">
              <span className="k-mono">01</span>Nadwozie i&nbsp;silnik
            </label>{" "}
            <label htmlFor="map-a">
              <span className="k-mono">02</span>Podwozie · na podnośniku
            </label>
          </div>
          <div className="k-hot__views">
            <div className="k-hot__panel k-hot__view--a">
              <div className="k-hot__stage">
                <div className="k-hot__pic">
                  <Image
                    src="/img/klasyk-podwozie.webp"
                    alt="Bordowy klasyk na podnośniku w warsztacie, widoczne podwozie: sprężyna, tarcza hamulcowa, wydech"
                    width={1344}
                    height={768}
                    sizes="(max-width: 900px) 100vw, 50vw"
                  />{" "}
                  <svg viewBox="0 0 1344 768" preserveAspectRatio="none" aria-hidden="true">
                    <g className="k-hot__lines">
                      <line x1="395" y1="140" x2="230" y2="70" />
                      <line x1="618" y1="240" x2="640" y2="40" />
                      <line x1="660" y1="355" x2="900" y2="600" />
                      <line x1="470" y1="385" x2="380" y2="640" />
                      <line x1="290" y1="470" x2="140" y2="560" />
                      <line x1="600" y1="425" x2="620" y2="710" />
                    </g>
                    <g className="k-hot__dot">
                      <circle cx="395" cy="140" r="16" />
                      <circle cx="395" cy="140" r="7" />
                    </g>
                    <g className="k-hot__dot">
                      <circle cx="618" cy="240" r="16" />
                      <circle cx="618" cy="240" r="7" />
                    </g>
                    <g className="k-hot__dot">
                      <circle cx="660" cy="355" r="16" />
                      <circle cx="660" cy="355" r="7" />
                    </g>
                    <g className="k-hot__dot">
                      <circle cx="470" cy="385" r="16" />
                      <circle cx="470" cy="385" r="7" />
                    </g>
                    <g className="k-hot__dot">
                      <circle cx="290" cy="470" r="16" />
                      <circle cx="290" cy="470" r="7" />
                    </g>
                    <g className="k-hot__dot">
                      <circle cx="600" cy="425" r="16" />
                      <circle cx="600" cy="425" r="7" />
                    </g>
                  </svg>{" "}
                  <span className="k-hot__tag">Zdjęcie poglądowe</span>
                </div>
                <ol className="k-hot__list">
                  <li style={{ "--x": "17.1%", "--y": "9.1%" } as React.CSSProperties} data-a="l">
                    <Link href="/uslugi">
                      <b>01</b>Oświetlenie
                    </Link>
                  </li>
                  <li style={{ "--x": "47.6%", "--y": "5.2%" } as React.CSSProperties}>
                    <Link href="/uslugi">
                      <b>02</b>Zawieszenie i&nbsp;amortyzatory
                    </Link>
                  </li>
                  <li style={{ "--x": "67.0%", "--y": "78.1%" } as React.CSSProperties}>
                    <Link href="/uslugi">
                      <b>03</b>Hamulce
                    </Link>
                  </li>
                  <li style={{ "--x": "28.3%", "--y": "83.3%" } as React.CSSProperties} data-a="l">
                    <Link href="/uslugi">
                      <b>04</b>Układ wydechowy
                    </Link>
                  </li>
                  <li style={{ "--x": "10.4%", "--y": "72.9%" } as React.CSSProperties} data-a="l">
                    <Link href="/uslugi">
                      <b>05</b>Opony i&nbsp;geometria
                    </Link>
                  </li>
                  <li style={{ "--x": "46.1%", "--y": "92.4%" } as React.CSSProperties}>
                    <Link href="/uslugi">
                      <b>06</b>Sprzęgło i&nbsp;skrzynia
                    </Link>
                  </li>
                </ol>
              </div>
              <div className="k-hot__bar">
                <p>
                  Auto wjeżdża na podnośnik, sprawdzamy zawieszenie, hamulce, wydech i&nbsp;napęd. Zdjęcia usterek
                  dostajesz przed naprawą.
                </p>
              </div>
            </div>
            <div className="k-hot__panel k-hot__view--b">
              <div className="k-hot__stage">
                <div className="k-hot__pic">
                  <Image
                    src="/img/klasyk-otwarta-maska.webp"
                    alt="Bordowe klasyczne coupe z otwartą maską i drzwiami, widoczny silnik i skórzane wnętrze"
                    width={1536}
                    height={864}
                    sizes="(max-width: 900px) 100vw, 50vw"
                  />{" "}
                  <svg viewBox="0 0 1536 864" preserveAspectRatio="none" aria-hidden="true">
                    <g className="k-hot__lines">
                      <line
                        pathLength="1"
                        style={{ "--i": "0" } as React.CSSProperties}
                        x1="455"
                        y1="390"
                        x2="200"
                        y2="240"
                      />
                      <line
                        pathLength="1"
                        style={{ "--i": "1" } as React.CSSProperties}
                        x1="200"
                        y1="440"
                        x2="120"
                        y2="720"
                      />
                      <line
                        pathLength="1"
                        style={{ "--i": "2" } as React.CSSProperties}
                        x1="760"
                        y1="600"
                        x2="720"
                        y2="815"
                      />
                      <line
                        pathLength="1"
                        style={{ "--i": "3" } as React.CSSProperties}
                        x1="880"
                        y1="300"
                        x2="900"
                        y2="70"
                      />
                      <line
                        pathLength="1"
                        style={{ "--i": "4" } as React.CSSProperties}
                        x1="1080"
                        y1="330"
                        x2="1420"
                        y2="150"
                      />
                      <line
                        pathLength="1"
                        style={{ "--i": "5" } as React.CSSProperties}
                        x1="1235"
                        y1="510"
                        x2="1420"
                        y2="720"
                      />
                    </g>
                    <g className="k-hot__dot" style={{ "--i": "0" } as React.CSSProperties}>
                      <circle cx="455" cy="390" r="18" />
                      <circle cx="455" cy="390" r="8" />
                    </g>
                    <g className="k-hot__dot" style={{ "--i": "1" } as React.CSSProperties}>
                      <circle cx="200" cy="440" r="18" />
                      <circle cx="200" cy="440" r="8" />
                    </g>
                    <g className="k-hot__dot" style={{ "--i": "2" } as React.CSSProperties}>
                      <circle cx="760" cy="600" r="18" />
                      <circle cx="760" cy="600" r="8" />
                    </g>
                    <g className="k-hot__dot" style={{ "--i": "3" } as React.CSSProperties}>
                      <circle cx="880" cy="300" r="18" />
                      <circle cx="880" cy="300" r="8" />
                    </g>
                    <g className="k-hot__dot" style={{ "--i": "4" } as React.CSSProperties}>
                      <circle cx="1080" cy="330" r="18" />
                      <circle cx="1080" cy="330" r="8" />
                    </g>
                    <g className="k-hot__dot" style={{ "--i": "5" } as React.CSSProperties}>
                      <circle cx="1235" cy="510" r="18" />
                      <circle cx="1235" cy="510" r="8" />
                    </g>
                  </svg>{" "}
                  <span className="k-hot__tag">Zdjęcie poglądowe</span>
                </div>
                <ol className="k-hot__list">
                  <li style={{ "--i": "0", "--x": "13.0%", "--y": "27.8%" } as React.CSSProperties} data-a="l">
                    <Link href="/uslugi/mechanika-silnika">
                      <b>01</b>Silnik i&nbsp;rozrząd
                    </Link>
                  </li>
                  <li style={{ "--i": "1", "--x": "7.8%", "--y": "83.3%" } as React.CSSProperties}>
                    <Link href="/uslugi">
                      <b>02</b>Oświetlenie
                    </Link>
                  </li>
                  <li style={{ "--i": "2", "--x": "46.9%", "--y": "94.3%" } as React.CSSProperties}>
                    <Link href="/uslugi">
                      <b>03</b>Hamulce
                    </Link>
                  </li>
                  <li style={{ "--i": "3", "--x": "58.6%", "--y": "8.1%" } as React.CSSProperties}>
                    <Link href="/uslugi">
                      <b>04</b>Klimatyzacja
                    </Link>
                  </li>
                  <li style={{ "--i": "4", "--x": "92.4%", "--y": "17.4%" } as React.CSSProperties} data-a="l">
                    <Link href="/uslugi/diagnostyka-komputerowa">
                      <b>05</b>Elektryka i&nbsp;diagnostyka
                    </Link>
                  </li>
                  <li style={{ "--i": "5", "--x": "92.4%", "--y": "83.3%" } as React.CSSProperties} data-a="l">
                    <Link href="/uslugi">
                      <b>06</b>Zawieszenie i&nbsp;geometria
                    </Link>
                  </li>
                </ol>
              </div>
              <div className="k-hot__bar">
                <p>
                  Odczyt błędów, test elektryki i&nbsp;oględziny silnika. Kosztorys dostajesz telefonicznie, zanim
                  cokolwiek ruszymy.
                </p>
              </div>
            </div>
          </div>
          <a className="k-btn k-btn--block" href={site.telHref}>
            <svg className="k-ic" aria-hidden="true">
              <use href="#i-phone" />
            </svg>
            Zadzwoń, by się umówić
          </a>
        </div>
      </section>
      <section className="k-sec k-lo" aria-labelledby="svc-h">
        <div className="k-wrap">
          <div className="k-sechead">
            <div>
              <p className="k-eyebrow">Usługi</p>
              <h2 id="svc-h" className="k-h2">
                Co <em>naprawiamy</em>
              </h2>
            </div>
            <div>
              <p>
                Mechanika, diagnostyka i&nbsp;serwis aut osobowych i&nbsp;dostawczych. Opisujemy zakres prac,
                a&nbsp;termin ustalisz telefonicznie.
              </p>
              <p style={{ marginTop: "20px" }}>
                <Link className="k-link" href="/uslugi">
                  Wszystkie 14 usług
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </Link>
              </p>
            </div>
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
            </Link>
          </div>
        </div>
      </section>
      {offer}
      <section className="k-sec k-hi" aria-labelledby="duo-h">
        <div className="k-wrap">
          <h2 id="duo-h" className="k-sr">
            Kanał do własnych napraw i auto zastępcze
          </h2>
          <div className="k-g2 k-duo">
            <article>
              <figure className="k-photo k-photo--chamfer" style={{ aspectRatio: "16/9" }}>
                <Image
                  src="/img/kanal-mechanik.webp"
                  alt="Kanał warsztatowy z oświetleniem LED, w kanale mechanik pod bordowym klasykiem"
                  width={2000}
                  height={1125}
                  sizes="(max-width: 900px) 100vw, 50vw"
                  style={{ objectPosition: "50% 35%" }}
                />
                <span className="k-photo__tag">Zdjęcie poglądowe</span>
              </figure>
              <p className="k-eyebrow">Wynajem kanału</p>
              <h3 className="k-duo__h">
                Wolisz naprawić sam? <br className="k-br" />
                <em>Weź kanał.</em>
              </h3>
              <p>
                Stanowisko z&nbsp;kanałem, oświetleniem i&nbsp;narzędziami wynajmujesz na godziny. Gdy utkniesz,
                mechanik podpowie albo przejmie naprawę.
              </p>
              <div className="k-btns" style={{ alignItems: "center", gap: "24px" }}>
                <a className="k-btn" href={site.telHref}>
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-phone" />
                  </svg>
                  Zadzwoń, by zarezerwować
                </a>
                <Link className="k-link" href="/wynajem-kanalu">
                  Szczegóły
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </Link>
              </div>
            </article>
            <article>
              <figure className="k-photo k-photo--chamfer" style={{ aspectRatio: "16/9" }}>
                <Image
                  src="/img/auto-zastepcze-kluczyki.jpg"
                  alt="Dłoń w rękawicy podaje klientowi kluczyki z czerwonym breloczkiem"
                  width={1600}
                  height={1200}
                  sizes="(max-width: 900px) 100vw, 50vw"
                />
                <span className="k-photo__tag">Zdjęcie poglądowe</span>
              </figure>
              <p className="k-eyebrow">Auto zastępcze</p>
              <h3 className="k-duo__h">
                Naprawa trwa. <br className="k-br" />
                <em>Ty jedziesz dalej.</em>
              </h3>
              <p>
                Przy przyjęciu auta do naprawy wydajemy samochód zastępczy na czas naprawy. Kluczyki dostajesz od ręki,
                zwracasz je przy odbiorze swojego auta.
              </p>
              <div className="k-btns">
                <a className="k-btn k-btn--ghost" href={site.telHref}>
                  <svg className="k-ic" aria-hidden="true">
                    <use href="#i-phone" />
                  </svg>
                  Zapytaj o&nbsp;auto zastępcze
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="k-sec" style={{ padding: "clamp(40px,4vw,56px) 0" }} aria-labelledby="rev-h">
        <div
          className="k-wrap"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px 40px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <h2 id="rev-h" className="k-mono k-muted">
              Opinie w&nbsp;Google
            </h2>
            <p className="k-lead" style={{ marginTop: "10px" }}>
              Sprawdź, co piszą o&nbsp;nas kierowcy z&nbsp;Legnicy i&nbsp;okolic.
            </p>
          </div>
          <a className="k-btn k-btn--ink" href="https://maps.google.com/?q=Auto-Serwis+Kuczak+Legnica">
            Zobacz opinie w&nbsp;Google
          </a>
        </div>
      </section>
      <section className="k-sec k-lo" aria-labelledby="loc-h">
        <div className="k-wrap k-split" style={{ alignItems: "stretch" }}>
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
          <div>
            <p className="k-eyebrow">Dojazd</p>
            <h2 id="loc-h" className="k-h2" style={{ marginTop: "20px" }}>
              Gdzie nas <br className="k-br" />
              <em>znaleźć</em>
            </h2>
            <p className="k-lead" style={{ marginTop: "20px" }}>
              ul.&nbsp;Przemysłowa&nbsp;12, 59-220 Legnica
              <br />
              Parking przy warsztacie: bezpłatny, 12&nbsp;miejsc.
            </p>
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
              </tbody>
            </table>
            <div className="k-btns" style={{ marginTop: "28px" }}>
              <a className="k-btn" href="https://maps.google.com/?q=Auto-Serwis+Kuczak+Legnica">
                <svg className="k-ic" aria-hidden="true">
                  <use href="#i-pin" />
                </svg>
                Wyznacz trasę
              </a>{" "}
              <a className="k-btn k-btn--ghost" href={site.telHref}>
                Zadzwoń
              </a>
            </div>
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
            </a>{" "}
            <Link className="k-btn k-btn--light" href="/kontakt">
              Napisz do nas
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
