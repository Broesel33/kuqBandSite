"use client";

import Link from "next/link";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const navLinks = [
  { href: "/", label: "Start" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/leistungen", label: "Leistungen" },
  { href: "/faq", label: "FAQ" },
  { href: "/repertoire", label: "Repertoire" },
  { href: "/galerie", label: "Galerie" },
  { href: "/termine", label: "Termine" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const detailsRef = useRef<HTMLDetailsElement>(null);

  // Close on route change
  useEffect(() => {
    if (detailsRef.current) detailsRef.current.open = false;
  }, [pathname]);

  // Scroll-aware shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // When menu opens, make background inert so VoiceOver/TalkBack and touch
  // can't reach the page content behind it. Reverse on close.
  useEffect(() => {
    const details = detailsRef.current;
    if (!details) return;
    const setBackgroundHidden = (hidden: boolean) => {
      const main = document.getElementById("main-content");
      const footer = document.querySelector("footer");
      for (const el of [main, footer]) {
        if (!el) continue;
        if (hidden) {
          el.setAttribute("inert", "");
          el.setAttribute("aria-hidden", "true");
        } else {
          el.removeAttribute("inert");
          el.removeAttribute("aria-hidden");
        }
      }
      // Am <html>-Element sperren: am <body> würde die mitlaufende Kopfzeile verrutschen.
      document.documentElement.style.overflow = hidden ? "hidden" : "";
    };
    // Das Menü beginnt direkt unter der Kopfzeile. Deren Lage hängt davon ab,
    // ob darüber noch der Banner steht.
    const placeMenu = () => {
      const header = details.closest("header");
      if (!details.open || !header) return;
      details.style.setProperty("--menu-top", `${header.getBoundingClientRect().bottom}px`);
    };
    const resizeObserver = new ResizeObserver(placeMenu);
    resizeObserver.observe(document.body);
    const onToggle = () => {
      placeMenu();
      setBackgroundHidden(details.open);
    };
    details.addEventListener("toggle", onToggle);
    return () => {
      details.removeEventListener("toggle", onToggle);
      resizeObserver.disconnect();
      setBackgroundHidden(false);
    };
  }, []);

  const closeMenu = () => {
    if (detailsRef.current) detailsRef.current.open = false;
  };

  // Escape-to-close für Mobile-Menü
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && detailsRef.current?.open) {
        detailsRef.current.open = false;
        // Fokus zurück auf den Menüknopf, sonst landet er im Leeren
        detailsRef.current.querySelector('summary')?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className="sticky top-0 w-full z-50"
      style={{
        backgroundColor: "var(--color-dark)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        boxShadow: scrolled ? "0 1px 12px rgba(0,0,0,0.25)" : "none",
        transition: "box-shadow 200ms cubic-bezier(0.22, 1, 0.36, 1)",
        paddingTop: "env(safe-area-inset-top)",
      }}
    >
      <div className="flex justify-between items-center w-full px-8 py-3 max-w-screen-xl mx-auto">
        <Link
          href="/"
          aria-label="Kreiz & Quer – Startseite"
          className="flex items-center"
        >
          <span
            aria-hidden="true"
            className="text-2xl font-semibold whitespace-nowrap"
            style={{ fontFamily: "var(--font-headline)", color: "var(--color-text-on-dark)", letterSpacing: "-0.02em" }}
          >
            Kreiz <span style={{ color: "var(--color-amber-on-dark)" }}>&amp;</span> Quer
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden min-[1100px]:flex items-center whitespace-nowrap gap-5 xl:gap-6" aria-label="Hauptnavigation">
          {navLinks.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`pb-0.5 font-medium text-sm nav-link${active ? " nav-link--active" : ""}`}
                style={{ fontFamily: "var(--font-ui)" }}
              >
                {label}
              </Link>
            );
          })}
          <Link
            href="/kontakt"
            className="ml-3 px-4 rounded-[10px] font-semibold text-sm btn-cta"
            style={{
              fontFamily: "var(--font-ui)",
              backgroundColor: "var(--color-amber)",
              color: "#000",
              minHeight: "44px",
              display: "inline-flex",
              alignItems: "center",
            }}
          >
            Unverbindlich anfragen
          </Link>
        </nav>

        {/*
          Mobile: native <details>/<summary> disclosure.
          Browsers handle the toggle natively — no JS click handlers.
          Works reliably with touch, VoiceOver, TalkBack, keyboard.
          The <summary> sits in the flex row; the menu drops below the header bar.
        */}
        <details ref={detailsRef} className="min-[1100px]:hidden mobile-nav-details">
          <summary
            aria-label="Menü"
            className="mobile-nav-summary flex items-center justify-center cursor-pointer"
            style={{
              width: "44px",
              height: "44px",
              color: "#e8f2f3",
              listStyle: "none",
              touchAction: "manipulation",
              WebkitTapHighlightColor: "transparent",
              userSelect: "none",
            }}
          >
            <span
              className="material-symbols-outlined mobile-nav-icon-menu"
              aria-hidden="true"
            >
              menu
            </span>
            <span
              className="material-symbols-outlined mobile-nav-icon-close"
              aria-hidden="true"
            >
              close
            </span>
          </summary>

          <nav
            id="mobile-menu"
            aria-label="Mobile Navigation"
            className="mobile-nav-menu"
            style={{
              backgroundColor: "var(--color-dark)",
              borderTop: "1px solid rgba(255,255,255,0.08)",
              padding: "0.5rem 1.5rem 1.5rem",
            }}
          >
            {navLinks.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={closeMenu}
                  aria-current={active ? "page" : undefined}
                  style={{
                    fontFamily: "var(--font-headline)",
                    color: active ? "var(--color-amber-on-dark)" : "var(--color-text-on-dark)",
                    fontWeight: 600,
                    fontSize: "1.75rem",
                    minHeight: "56px",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    padding: "0 0.75rem",
                    borderRadius: "8px",
                  }}
                >
                  {label}
                </Link>
              );
            })}
            <Link
              href="/kontakt"
              onClick={closeMenu}
              className="btn-cta"
              style={{
                marginTop: "1rem",
                backgroundColor: "var(--color-amber)",
                color: "#000",
                fontFamily: "var(--font-ui)",
                fontWeight: 600,
                fontSize: "1rem",
                minHeight: "48px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              Unverbindlich anfragen
            </Link>
            <div className="mobile-nav-contact">
              <a href="tel:+436802378954">
                <span className="material-symbols-outlined" aria-hidden="true">phone</span>
                Anrufen
              </a>
              <a href="https://wa.me/436802378954" target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="w-5 h-5" />
                WhatsApp<span className="sr-only">, öffnet in neuem Tab</span>
              </a>
            </div>
          </nav>
        </details>
      </div>
    </header>
  );
}
