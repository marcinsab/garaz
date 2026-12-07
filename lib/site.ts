/**
 * Dane firmy używane w całym serwisie.
 * UWAGA: to dane przykładowe z projektu graficznego. Przed publikacją podmień je na prawdziwe
 * (część adresu występuje też bezpośrednio w treści stron: szukaj „Przemysłowa”).
 */
export const site = {
  name: "Auto-Serwis Kuczak",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  phone: "+48 604 212 212",
  telHref: "tel:+48604212212",
  email: "serwis@kuczak.pl",
  mailHref: "mailto:serwis@kuczak.pl",
  street: "ul. Przemysłowa 12",
  postalCode: "59-220",
  city: "Legnica",
  nip: "691-238-45-17",
  regon: "390512784",
} as const;

export const nav = [
  { href: "/uslugi", label: "Usługi" },
  { href: "/serwis-24h", label: "Serwis 24h" },
  { href: "/mobilny-mechanik", label: "Mobilny mechanik" },
  { href: "/wynajem-kanalu", label: "Wynajem kanału" },
  { href: "/o-nas", label: "O nas" },
  { href: "/kontakt", label: "Kontakt" },
] as const;
