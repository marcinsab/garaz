import localFont from "next/font/local";
import { Space_Mono } from "next/font/google";

/** Nagłówki: Big Shoulders (OFL). */
export const display = localFont({
  variable: "--font-display",
  display: "swap",
  src: [
    { path: "./fonts/BigShoulders-Bold.ttf", weight: "700" },
    { path: "./fonts/BigShoulders-ExtraBold.ttf", weight: "800" },
    { path: "./fonts/BigShoulders-Black.ttf", weight: "900" },
  ],
});

/** Tekst: Ridley Grotesk (font komercyjny, wymaga licencji webowej). */
export const body = localFont({
  variable: "--font-body",
  display: "swap",
  src: [
    { path: "./fonts/RidleyGrotesk-Regular.otf", weight: "400" },
    { path: "./fonts/RidleyGrotesk-Medium.otf", weight: "500" },
    { path: "./fonts/RidleyGrotesk-SemiBold.otf", weight: "600" },
    { path: "./fonts/RidleyGrotesk-Bold.otf", weight: "700" },
  ],
});

/** Etykiety: Space Mono (OFL). */
export const mono = Space_Mono({
  variable: "--font-mono",
  weight: ["400", "700"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
});
