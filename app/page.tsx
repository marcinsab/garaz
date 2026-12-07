import { HomePage } from "@/components/home/HomePage";
import { OfferBanner } from "@/components/home/OfferBanner";

/** Strona główna, wariant A (baner „Wycena usług bezpłatna” i ciemny blok pakietu). */
export default function Home() {
  return <HomePage offer={<OfferBanner />} />;
}
