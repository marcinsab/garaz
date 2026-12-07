# Auto-Serwis Kuczak — strona www

Serwis warsztatu samochodowego zakodowany z projektu graficznego (wersja 2).
Next.js 16 (App Router, React 19, TypeScript), uruchamiany w Dockerze.

## Uruchomienie

Docker (produkcyjnie):

```bash
docker compose up -d --build
```

Serwis działa na http://localhost:3000. Inny port: `PORT=3100 docker compose up -d --build`.
Publiczny adres serwisu (metadane, `sitemap.xml`, `robots.txt`) ustaw przed buildem w pliku `.env`
(wzór w `.env.example`): `NEXT_PUBLIC_SITE_URL=https://twoja-domena.pl`.

Lokalnie (programowanie):

```bash
npm install
npm run dev
```

Pozostałe polecenia: `npm run build`, `npm run lint`.

## Strony

| Adres | Strona |
| --- | --- |
| `/` | Strona główna, wariant A (baner „Wycena usług bezpłatna” i ciemny blok pakietu) |
| `/wariant-b` | Strona główna, wariant B (wycena i pakiet jako dwie karty), podgląd bez indeksowania |
| `/uslugi` | Lista usług |
| `/uslugi/diagnostyka-komputerowa`, `/uslugi/mechanika-silnika`, `/uslugi/wulkanizacja`, `/uslugi/sklad-opon` | Podstrony usług |
| `/mobilny-mechanik`, `/serwis-24h`, `/wynajem-kanalu`, `/o-nas`, `/kontakt` | Pozostałe podstrony |

Po wyborze wariantu strony głównej: zostaw w `app/page.tsx` właściwy komponent
(`OfferBanner` albo `OfferCards`) i usuń katalog `app/wariant-b` oraz wpis w `app/robots.ts`.

## Struktura

- `app/` — trasy, `layout.tsx` (pasek górny, nagłówek, stopka, pasek akcji na telefonie), fonty
- `app/kuczak.css` — design system (prefiks `k-`, zapytania kontenerowe), `app/globals.css` — dodatki
- `components/` — nagłówek z menu mobilnym, stopka, ikony, formularz, sekcje strony głównej
- `lib/site.ts` — dane firmy i nawigacja
- `public/img/` — zdjęcia, `public/logo.svg` — logo

## Do uzupełnienia przed publikacją

- **Dane firmy są przykładowe** (adres, telefon, e-mail, NIP, REGON, nazwiska zespołu, lista marek).
  Telefon i e-mail zmienisz w `lib/site.ts`; adres występuje też w treści stron (szukaj „Przemysłowa”).
- **Formularz kontaktowy nie ma backendu.** Po zatwierdzeniu otwiera program pocztowy odwiedzającego
  z gotową wiadomością (`components/ContactForm.tsx`). Wysyłkę z serwera trzeba dopisać.
- **Font Ridley Grotesk nie jest w repo** (font komercyjny, wymaga licencji na użycie w sieci).
  Przed buildem dograj cztery pliki do `app/fonts/`: `RidleyGrotesk-Regular.otf`, `-Medium.otf`,
  `-SemiBold.otf`, `-Bold.otf`. Bez nich `npm run build` i build Dockera kończą się błędem.
  Big Shoulders i Space Mono są na licencji OFL i są w repo.
- Linki „Polityka prywatności” i regulaminy w stopce są na razie zwykłym tekstem.
- Zdjęcia są poglądowe (wygenerowane), oznaczone na stronie jako „Zdjęcie poglądowe”.
