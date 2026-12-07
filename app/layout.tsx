import type { Metadata, Viewport } from "next";
import { CallBar } from "@/components/CallBar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { IconSprite } from "@/components/Icons";
import { TopBar } from "@/components/TopBar";
import { site } from "@/lib/site";
import { body, display, mono } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Auto-Serwis Kuczak — warsztat samochodowy 24 h w Legnicy",
    template: "%s · Auto-Serwis Kuczak",
  },
  description:
    "Warsztat samochodowy w Legnicy czynny 24 h na dobę. Bezpłatna wycena, auto zastępcze na czas naprawy, wulkanizacja, mobilny mechanik i wynajem kanału.",
  openGraph: {
    type: "website",
    locale: "pl_PL",
    siteName: site.name,
    images: ["/img/hero-klasyk-podnosnik.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#1D1916",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: site.name,
  url: site.url,
  telephone: site.telHref.replace("tel:", ""),
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.street.replace(/ /g, " "),
    postalCode: site.postalCode,
    addressLocality: site.city,
    addressCountry: "PL",
  },
  openingHours: "Mo-Su 00:00-24:00",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <div className="k">
          <IconSprite />
          <a className="k-skip" href="#tresc">
            Przejdź do treści
          </a>
          <TopBar />
          <Header />
          {children}
          <Footer />
          <CallBar />
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
