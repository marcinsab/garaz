import Link from "next/link";
import { site } from "@/lib/site";

/** Wariant A: czerwony baner na całą szerokość i ciemny blok pakietu. */
export function OfferBanner() {
  return (
    <>
      <section className="k-free" aria-labelledby="free-h">
        <div className="k-wrap k-free__in">
          <div>
            <p className="k-eyebrow">Zanim cokolwiek naprawimy</p>
            <h2 id="free-h" className="k-free__big">
              Wycena usług <br className="k-br" />
              <em>bezpłatna</em>
            </h2>
          </div>
          <div>
            <p className="k-lead">
              Opisz usterkę przez telefon albo podjedź do warsztatu. Wycenę dostajesz za darmo i&nbsp;bez zobowiązań,
              a&nbsp;naprawę zaczynamy dopiero po Twojej zgodzie.
            </p>
            <div className="k-btns">
              <a className="k-btn k-btn--ink" href={site.telHref}>
                <svg className="k-ic" aria-hidden="true">
                  <use href="#i-phone" />
                </svg>
                Zadzwoń po wycenę
              </a>
              <Link className="k-btn k-btn--light" href="/kontakt">
                Napisz do nas
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="k-sec k-dark k-pack" aria-labelledby="pack-h">
        <div className="k-wrap k-split" style={{ alignItems: "center" }}>
          <div>
            <p className="k-eyebrow">Naprawy w&nbsp;pakiecie</p>
            <h2 id="pack-h" className="k-h2" style={{ marginTop: "20px" }}>
              Kilka napraw naraz? <br className="k-br" />
              <em>Taniej w&nbsp;pakiecie</em>
            </h2>
            <p className="k-lead" style={{ marginTop: "24px" }}>
              Zlecasz kilka prac przy jednej wizycie, a&nbsp;my wyceniamy je razem, korzystniej niż każdą osobno. Auto
              stoi w&nbsp;warsztacie tylko raz.
            </p>
            <div className="k-btns" style={{ marginTop: "28px" }}>
              <a className="k-btn" href={site.telHref}>
                <svg className="k-ic" aria-hidden="true">
                  <use href="#i-phone" />
                </svg>
                Zapytaj o&nbsp;pakiet
              </a>
            </div>
          </div>
          <ul className="k-pack__list" aria-label="Przykładowy pakiet">
            <li>
              <svg className="k-ic k-ic--l" aria-hidden="true">
                <use href="#i-drop" />
              </svg>
              <b>Olej</b>
              <span>z&nbsp;filtrami</span>
            </li>
            <li>
              <svg className="k-ic k-ic--l" aria-hidden="true">
                <use href="#i-brake" />
              </svg>
              <b>Klocki</b>
              <span>przód lub tył</span>
            </li>
            <li>
              <svg className="k-ic k-ic--l" aria-hidden="true">
                <use href="#i-tire" />
              </svg>
              <b>Tarcze</b>
              <span>komplet na oś</span>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
