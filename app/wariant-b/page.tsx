import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";
import { OfferCards } from "@/components/home/OfferCards";

// Podgląd dla klienta: ta sama strona główna z sekcją wyceny i pakietu jako dwie karty.
export const metadata: Metadata = {
  title: "Strona główna, wariant B",
  robots: { index: false, follow: false },
};

export default function HomeVariantB() {
  return <HomePage offer={<OfferCards />} />;
}
