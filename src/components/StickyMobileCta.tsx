"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function StickyMobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setVisible(total > 0 && scrolled / total >= 0.5);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      aria-hidden={!visible}
      style={{
        position: "fixed",
        bottom: "calc(0.75rem + env(safe-area-inset-bottom, 0px))",
        left: "50%",
        transform: `translateX(-50%) translateY(${visible ? "0" : "120%"})`,
        transition: "transform 300ms cubic-bezier(0.22, 1, 0.36, 1)",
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
