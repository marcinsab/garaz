"use client";

import { useEffect, useState } from "react";

const fmt = () =>
  new Intl.DateTimeFormat("pl-PL", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Warsaw" }).format(
    new Date(),
  );

/** Aktualna godzina w Polsce (HH:MM), odświeżana co pół minuty. */
export function NowClock() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => setNow(fmt());
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  // Przed hydracją nie znamy godziny odwiedzającego, więc zostawiamy stałą szerokość.
  return <span suppressHydrationWarning>{now ?? "--:--"}</span>;
}
