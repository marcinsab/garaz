"use client";

import { useState } from "react";
import { site } from "@/lib/site";

/**
 * Formularz zgłoszenia. Serwis nie ma własnego backendu do wysyłki poczty,
 * więc po zatwierdzeniu otwieramy program pocztowy odwiedzającego z gotową wiadomością.
 * Żeby wysyłać zgłoszenia z serwera, podmień onSubmit na wywołanie własnego API.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const lines = [
      `Czego dotyczy: ${get("temat")}`,
      `Marka i model: ${get("auto")}`,
      `Rok produkcji: ${get("rok")}`,
      `Numer rejestracyjny: ${get("rejestracja")}`,
      `Preferowany termin: ${get("termin")}`,
      `Telefon: ${get("telefon")}`,
      `E-mail: ${get("email")}`,
      "",
      get("opis"),
    ];
    const subject = `Zgłoszenie ze strony: ${get("temat")}`;
    // mailto: to adres zewnętrzny, nie trasa Next.js
    window.open(
      `${site.mailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`,
      "_self",
    );
    setSent(true);
  }

  return (
    <form className="k-form" onSubmit={onSubmit}>
      <fieldset className="k-field k-field--full">
        <legend className="k-label" style={{ marginBottom: "10px" }}>
          Czego dotyczy
        </legend>
        <div className="k-chips">
          <input type="radio" name="temat" value="Usługa" id="c1" defaultChecked />
          <label htmlFor="c1">Usługa</label>
          <input type="radio" name="temat" value="Kanał" id="c2" />
          <label htmlFor="c2">Kanał</label>
          <input type="radio" name="temat" value="Auto zastępcze" id="c3" />
          <label htmlFor="c3">Auto zastępcze</label>
          <input type="radio" name="temat" value="Inne" id="c4" />
          <label htmlFor="c4">Inne</label>
        </div>
      </fieldset>
      <div className="k-field">
        <label className="k-label" htmlFor="k-auto">
          Marka i&nbsp;model
        </label>
        <input className="k-input" id="k-auto" name="auto" type="text" placeholder="Np. Ford Focus II" />
      </div>
      <div className="k-field">
        <label className="k-label" htmlFor="k-rok">
          Rok produkcji
        </label>
        <input className="k-input" id="k-rok" name="rok" type="text" inputMode="numeric" placeholder="Np. 2009" />
      </div>
      <div className="k-field">
        <label className="k-label" htmlFor="k-rej">
          Numer rejestracyjny <small>opcjonalnie</small>
        </label>
        <input className="k-input" id="k-rej" name="rejestracja" type="text" />
      </div>
      <div className="k-field">
        <label className="k-label" htmlFor="k-data">
          Preferowany termin
        </label>
        <input className="k-input" id="k-data" name="termin" type="date" />
      </div>
      <div className="k-field k-field--full">
        <label className="k-label" htmlFor="k-opis">
          Opis
        </label>
        <textarea
          className="k-textarea"
          id="k-opis"
          name="opis"
          required
          placeholder="Co się dzieje? Od kiedy? Co już zrobiłeś?"
        />
        <p className="k-hint">Nie musisz znać nazwy usterki. Opisz własnymi słowami.</p>
      </div>
      <div className="k-field">
        <label className="k-label" htmlFor="k-tel">
          Telefon
        </label>
        <input
          className="k-input"
          id="k-tel"
          name="telefon"
          required
          type="tel"
          autoComplete="tel"
          placeholder="+48 601 234 567"
        />
      </div>
      <div className="k-field">
        <label className="k-label" htmlFor="k-mail">
          E-mail <small>opcjonalnie</small>
        </label>
        <input className="k-input" id="k-mail" name="email" type="email" autoComplete="email" />
      </div>
      <div className="k-field k-field--full">
        <label className="k-check">
          <input type="checkbox" name="zgoda" required />
          <span>Zgadzam się na kontakt w&nbsp;sprawie zgłoszenia zgodnie z&nbsp;polityką prywatności.</span>
        </label>
      </div>
      <div className="k-field k-field--full">
        <button className="k-btn" type="submit" style={{ justifySelf: "start" }}>
          Wyślij zgłoszenie
        </button>
      </div>
      {sent && (
        <p className="k-form__note" role="status">
          Otworzyliśmy Twój program pocztowy z gotową wiadomością. Wyślij ją, a oddzwonimy z terminem. Jeśli nic się nie
          otworzyło, napisz na {site.email} albo zadzwoń: {site.phone}.
        </p>
      )}
    </form>
  );
}
