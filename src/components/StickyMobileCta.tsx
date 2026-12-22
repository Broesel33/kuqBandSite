"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function StickyMobileCta() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    function handleScroll() {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setVisible(total > 0 && scrolled / total >= 0.5);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Auf der Kontaktseite führt der Knopf nirgendwohin und verdeckt nur das Formular
  if (pathname === "/kontakt") return null;

  return (
    <div
      aria-hidden={!visible}
      style={{
        position: "fixed",
        bottom: "calc(0.75rem + env(safe-area-inset-bottom, 0px))",
        left: "50%",
        // Versteckt: eigene Höhe plus Abstand unten (inkl. safe-area) und Schatten
        transform: `translateX(-50%) translateY(${visible ? "0" : "calc(100% + 2rem + env(safe-area-inset-bottom, 0px))"})`,
        visibility: visible ? "visible" : "hidden",
        // visibility erst nach der Fahrt nach unten umschalten, beim Einblenden sofort
        transition: `transform 300ms cubic-bezier(0.22, 1, 0.36, 1), visibility 0s linear ${visible ? "0s" : "300ms"}`,
        zIndex: 40,
        display: "none",
      }}
      className="mobile-sticky-cta"
    >
      <Link
        href="/kontakt"
        tabIndex={visible ? 0 : -1}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          backgroundColor: "var(--color-dark)",
          color: "var(--color-amber-on-dark)",
          fontFamily: "var(--font-ui)",
          fontWeight: 600,
          fontSize: "0.9375rem",
          padding: "0.75rem 1.5rem",
          borderRadius: "12px",
          border: "2px solid var(--color-amber-on-dark)",
          textDecoration: "none",
          minHeight: "48px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
          whiteSpace: "nowrap",
        }}
      >
        <span className="material-symbols-outlined" aria-hidden="true" style={{ fontSize: "18px" }}>
          mail
        </span>
        Jetzt anfragen
      </Link>
    </div>
  );
}
