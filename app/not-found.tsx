import Link from "next/link";
import { Icon } from "@/components/Icons";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <main id="tresc">
      <section className="k-sec k-dark">
        <div className="k-wrap">
          <p className="k-eyebrow">Błąd 404</p>
          <h1 className="k-h1" style={{ marginTop: 22 }}>
            Tej strony <br className="k-br" />
            <em>nie ma</em>
          </h1>
          <p className="k-lead" style={{ marginTop: 24 }}>
            Adres mógł się zmienić. Wróć na stronę główną albo zadzwoń, pomożemy od ręki.
          </p>
          <div className="k-btns" style={{ marginTop: 28 }}>
            <Link className="k-btn" href="/">
              Strona główna
            </Link>
            <a className="k-btn k-btn--ghost" href={site.telHref}>
              <Icon name="phone" />
              Zadzwoń 24h
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
