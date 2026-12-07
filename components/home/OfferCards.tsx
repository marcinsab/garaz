import { site } from "@/lib/site";

/** Wariant B: dwie karty obok siebie (czerwona wycena, ciemny pakiet). */
export function OfferCards() {
  return (
    <>
      <section className="k-mid" aria-labelledby="free-h">
        <div className="k-wrap k-mid__in">
          <div className="k-mid__card k-mid__card--red">
            <p className="k-eyebrow">Zanim cokolwiek naprawimy</p>
            <h2 id="free-h" className="k-mid__h">
              Wycena usług <br />
              <em>bezpłatna</em>
            </h2>
            <p>
              Opisz usterkę przez telefon albo podjedź do warsztatu. Wycenę dostajesz za darmo i&nbsp;bez zobowiązań,
              a&nbsp;naprawę zaczynamy dopiero po Twojej zgodzie.
            </p>
            <a className="k-btn k-btn--ink" href={site.telHref}>
              <svg className="k-ic" aria-hidden="true">
                <use href="#i-phone" />
              </svg>
              Zadzwoń po wycenę
            </a>
          </div>
          <div className="k-mid__card k-mid__card--ink">
            <p className="k-eyebrow">Naprawy w&nbsp;pakiecie</p>
            <h2 className="k-mid__h">
              Kilka napraw? <br />
              <em>Taniej w&nbsp;pakiecie</em>
            </h2>
            <p>Zlecasz kilka prac przy jednej wizycie, a&nbsp;my wyceniamy je razem, korzystniej niż każdą osobno.</p>
            <ul className="k-lite__chips" aria-label="Przykładowy pakiet">
              <li>
                <svg className="k-ic" aria-hidden="true">
                  <use href="#i-drop" />
                </svg>
                Olej
              </li>
              <li>
                <svg className="k-ic" aria-hidden="true">
                  <use href="#i-brake" />
                </svg>
                Klocki
              </li>
              <li>
                <svg className="k-ic" aria-hidden="true">
                  <use href="#i-tire" />
                </svg>
                Tarcze
              </li>
            </ul>
            <a className="k-btn" href={site.telHref}>
              <svg className="k-ic" aria-hidden="true">
                <use href="#i-phone" />
              </svg>
              Zapytaj o&nbsp;pakiet
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
