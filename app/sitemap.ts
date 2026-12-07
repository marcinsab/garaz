import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const routes = [
  "/",
  "/uslugi",
  "/uslugi/diagnostyka-komputerowa",
  "/uslugi/mechanika-silnika",
  "/uslugi/wulkanizacja",
  "/uslugi/sklad-opon",
  "/mobilny-mechanik",
  "/serwis-24h",
  "/wynajem-kanalu",
  "/o-nas",
  "/kontakt",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({ url: new URL(path, site.url).toString(), priority: path === "/" ? 1 : 0.7 }));
}
