"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icons";
import { nav, site } from "@/lib/site";

const isActive = (pathname: string, href: string) => pathname === href || pathname.startsWith(href + "/");

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const burger = burgerRef.current;
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      burger?.focus();
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className="k-head">
        <div className="k-wrap k-head__in">
          <Link className="k-logo" href="/" aria-label="Auto-Serwis Kuczak — strona główna">
            <Image src="/logo.svg" alt="Auto-Serwis Kuczak" width={124} height={124} priority unoptimized />
          </Link>
          <nav className="k-nav" aria-label="Główna">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} aria-current={isActive(pathname, item.href) ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="k-head__cta">
            <a className="k-btn k-btn--sm" href={site.telHref} aria-label="Zadzwoń 24h">
              <Icon name="phone" />
              <span>Zadzwoń 24h</span>
            </a>
            <button
              ref={burgerRef}
              className="k-btn k-btn--sm k-btn--ghost k-btn--icon k-burger"
              type="button"
              aria-label="Otwórz menu"
              aria-expanded={open}
              aria-controls="menu-mobilne"
              onClick={() => setOpen(true)}
            >
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>

      <div id="menu-mobilne" className="k k-dark mm" role="dialog" aria-modal="true" aria-label="Menu" hidden={!open}>
        <div className="k-head">
          <div className="k-wrap k-head__in">
            <Link className="k-logo" href="/" aria-label="Auto-Serwis Kuczak — strona główna" onClick={close}>
              <Image src="/logo.svg" alt="Auto-Serwis Kuczak" width={124} height={124} unoptimized />
            </Link>
            <div className="k-head__cta">
              <button
                ref={closeRef}
                className="k-btn k-btn--sm k-btn--ghost k-btn--icon"
                type="button"
                aria-label="Zamknij menu"
                onClick={close}
              >
                <Icon name="x" />
              </button>
            </div>
          </div>
        </div>
        <nav aria-label="Menu główne" style={{ marginTop: 8 }}>
          {nav.map((item) => (
            <Link
              key={item.href}
              className="mm__a"
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              onClick={close}
            >
              {item.label}
              <Icon name="arrow" className="k-ic k-ic--l" />
            </Link>
          ))}
        </nav>
        <div className="k-wrap mm__foot">
          <a className="k-btn k-btn--block" href={site.telHref}>
            <Icon name="phone" />
            Zadzwoń 24h
          </a>
          <p className="k-live" style={{ justifyContent: "center" }}>
            <i />
            Czynne 24&nbsp;h / 7&nbsp;dni
          </p>
          <p className="k-small" style={{ textAlign: "center", color: "var(--k-muted)" }}>
            {site.street}, {site.city}
          </p>
        </div>
      </div>
    </>
  );
}
