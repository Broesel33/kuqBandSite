"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { sendContactForm, ContactFormData } from "@/app/kontakt/actions";
import { VALID_ANLASS, FIELD_LIMITS } from "@/lib/contactForm";

type FieldErrors = Partial<Record<keyof ContactFormData | "_global", string>>;

function validate(data: ContactFormData): FieldErrors {
  const errors: FieldErrors = {};
  if (!data.name.trim()) errors.name = "Name ist erforderlich.";
  if (!data.email.trim()) {
    errors.email = "E-Mail-Adresse ist erforderlich.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Bitte eine gültige E-Mail-Adresse eingeben.";
  }
  if (!data.anlass) errors.anlass = "Bitte einen Anlass auswählen.";
  if (!data.nachricht.trim()) errors.nachricht = "Nachricht ist erforderlich.";
  return errors;
}

const FIELD_IDS: Record<string, string> = {
  name: "contact-name",
  email: "contact-email",
  telefon: "contact-telefon",
  datum: "contact-datum",
  anlass: "contact-anlass",
  nachricht: "contact-nachricht",
};

const SENDE_FEHLER =
  "Deine Anfrage konnte nicht gesendet werden. Prüfe deine Internetverbindung und versuche es noch einmal. " +
  "Oder melde dich direkt: +43 680 23 78 95 4 oder kontakt@kreizundquer.at. Deine Eingaben sind noch da.";

const inputBase: React.CSSProperties = {
  width: "100%",
  padding: "0.75rem",
  border: "1px solid var(--color-text-muted)",
  borderRadius: "0.5rem",
  background: "#fff",
  color: "var(--color-text)",
  fontFamily: "var(--font-body)",
  fontSize: "1rem",
  transition: "border-color 0.2s",
};

const fieldStyle = (error?: string): React.CSSProperties => ({
  ...inputBase,
  border: `1px solid ${error ? "var(--color-error)" : "var(--color-text-muted)"}`,
});

export default function ContactForm() {
  const searchParams = useSearchParams();
  const initialAnlass = (() => {
    const param = searchParams.get("anlass");
    return param && (VALID_ANLASS as readonly string[]).includes(param) ? param : "";
  })();

  const [form, setForm] = useState<ContactFormData>({
    name: "",
    email: "",
    telefon: "",
    datum: "",
    anlass: initialAnlass,
    nachricht: "",
    website: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const globalErrorRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  // Sperre gegen doppeltes Absenden; ein State wäre bei schnellem Doppel-Enter zu spät
  const sendingRef = useRef(false);
  // Welche Meldung nach dem nächsten Rendern den Fokus bekommt
  const [focusRequest, setFocusRequest] = useState<{ target: "summary" | "global" } | null>(null);

  useEffect(() => {
    if (!focusRequest) return;
    (focusRequest.target === "summary" ? summaryRef : globalErrorRef).current?.focus();
  }, [focusRequest]);

  useEffect(() => {
    if (sent) successRef.current?.focus();
  }, [sent]);

  // Beispieljahr immer in der Zukunft. Kein Hydration-Problem: Das Formular wird
  // wegen useSearchParams erst im Browser gerendert.
  const beispielJahr = new Date().getFullYear() + 1;

  const focusField = (field: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById(FIELD_IDS[field])?.focus();
  };

  const set = (field: keyof ContactFormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setShowSummary(false);
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (sendingRef.current) return;
    const clientErrors = validate(form);
    if (Object.keys(clientErrors).length > 0) {
      showErrors(clientErrors);
      return;
    }
    setErrors({});
    setShowSummary(false);
    sendingRef.current = true;
    setSubmitting(true);
    try {
      const result = await sendContactForm(form);
      if (result.success) {
        setSent(true);
      } else {
        showErrors(result.errors ?? { _global: SENDE_FEHLER });
      }
    } catch {
      // Verbindungsabbruch o. Ä.: Eingaben bleiben im Formular erhalten
      showErrors({ _global: SENDE_FEHLER });
    } finally {
      sendingRef.current = false;
      setSubmitting(false);
    }
  }

  function showErrors(next: FieldErrors) {
    const hasFieldErrors = Object.keys(next).some((k) => k !== "_global");
    setErrors(next);
    setShowSummary(hasFieldErrors);
    setFocusRequest({ target: hasFieldErrors ? "summary" : "global" });
  }

  if (sent) {
    return (
      <div
        style={{
          background: "var(--color-warm-gray)",
          borderRadius: "0.875rem",
          padding: "2.5rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1rem",
          textAlign: "center",
        }}
      >
        <span
          className="material-symbols-outlined"
          aria-hidden="true"
          style={{ fontSize: "3rem", color: "var(--color-success)" }}
        >
          check_circle
        </span>
        <h2
          ref={successRef}
          tabIndex={-1}
          aria-describedby="contact-success-text"
          style={{ fontFamily: "var(--font-headline)", fontSize: "1.5rem", color: "var(--color-text)" }}
        >
          Danke für deine Anfrage
        </h2>
        <p id="contact-success-text" style={{ fontFamily: "var(--font-body)", color: "var(--color-text-secondary)" }}>
          Wir melden uns innerhalb von 24 Stunden persönlich bei dir.
        </p>
      </div>
    );
  }

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "0.8125rem",
    fontWeight: 500,
    letterSpacing: "0.01em",
    color: "var(--color-text-secondary)",
    fontFamily: "var(--font-ui)",
    marginBottom: "0.375rem",
  };

  const errorStyle: React.CSSProperties = {
    color: "var(--color-error)",
    fontSize: "0.8125rem",
    marginTop: "0.375rem",
    fontFamily: "var(--font-ui)",
  };

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Kontaktformular">
      {showSummary && Object.keys(errors).filter(k => k !== "_global").length > 0 && (
        <div
          ref={summaryRef}
          role="alert"
          tabIndex={-1}
          style={{
            marginBottom: "1.5rem",
            padding: "0.875rem 1rem",
            background: "rgba(220,38,38,0.08)",
            borderRadius: "0.5rem",
            borderLeft: "3px solid var(--color-error)",
            color: "var(--color-error)",
            fontSize: "0.875rem",
            fontFamily: "var(--font-ui)",
          }}
        >
          {(() => {
            const fieldErrors = Object.entries(errors).filter(
              (entry): entry is [string, string] => entry[0] !== "_global" && !!entry[1]
            );
            return (
              <>
                <p style={{ margin: 0, marginBottom: "0.5rem" }}>
                  {fieldErrors.length} Fehler gefunden. Bitte korrigiere die markierten Felder.
                </p>
                <ul style={{ margin: 0, paddingLeft: "1.25rem" }}>
                  {fieldErrors.map(([field, message]) => (
                    <li key={field}>
                      <a
                        href={`#${FIELD_IDS[field]}`}
                        onClick={focusField(field)}
                        style={{ color: "inherit", textDecoration: "underline" }}
                      >
                        {message}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            );
          })()}
        </div>
      )}

      <p style={{ fontSize: "0.8125rem", color: "var(--color-text-secondary)", marginBottom: "2rem", fontFamily: "var(--font-ui)" }}>
        Felder mit <abbr title="Pflichtfeld" aria-label="Pflichtfeld">*</abbr> brauchen wir, um dir antworten zu können.
      </p>

      {errors._global && (
        <div ref={globalErrorRef} tabIndex={-1} role="alert" style={{ ...errorStyle, marginBottom: "1.5rem", padding: "0.75rem 1rem", background: "rgba(220,38,38,0.08)", borderRadius: "0.5rem" }}>
          {errors._global}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {/* Name */}
        <div>
          <label htmlFor="contact-name" style={labelStyle}>
            Name <abbr title="Pflichtfeld" aria-label="Pflichtfeld">*</abbr>
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            maxLength={FIELD_LIMITS.name}
            aria-required
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            value={form.name}
            onChange={set("name")}
            style={fieldStyle(errors.name)}
          />
          {errors.name && <span id="contact-name-error" role="alert" style={errorStyle}>{errors.name}</span>}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="contact-email" style={labelStyle}>
            E-Mail <abbr title="Pflichtfeld" aria-label="Pflichtfeld">*</abbr>
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            maxLength={FIELD_LIMITS.email}
            aria-required
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            value={form.email}
            onChange={set("email")}
            style={fieldStyle(errors.email)}
          />
          {errors.email && <span id="contact-email-error" role="alert" style={errorStyle}>{errors.email}</span>}
        </div>

        {/* Telefon */}
        <div>
          <label htmlFor="contact-telefon" style={labelStyle}>Telefon</label>
          <input
            id="contact-telefon"
            type="tel"
            autoComplete="tel"
            maxLength={FIELD_LIMITS.telefon}
            value={form.telefon}
            onChange={set("telefon")}
            style={inputBase}
          />
        </div>

        {/* Datum */}
        {form.anlass !== "Presse / Kooperation" && (
          <div>
            <label htmlFor="contact-datum" style={labelStyle}>Wunschdatum (optional)</label>
            {/* Bewusst kein type="date": Das native Datumsfeld wird von manchen
                Screenreadern (z. B. JAWS in Chrome) falsch beschriftet ("Baujahr"). */}
            <input
              id="contact-datum"
              type="text"
              autoComplete="off"
              maxLength={FIELD_LIMITS.datum}
              value={form.datum}
              onChange={set("datum")}
              placeholder={`z. B. 20.09.${beispielJahr}`}
              aria-describedby="contact-datum-hint"
              style={inputBase}
            />
            <p id="contact-datum-hint" style={{ margin: "0.25rem 0 0", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
              Tag.Monat.Jahr, ungefähr reicht auch.
            </p>
          </div>
        )}

        {/* Anlass */}
        <div className="sm:col-span-2">
          <label htmlFor="contact-anlass" style={labelStyle}>
            Anlass <abbr title="Pflichtfeld" aria-label="Pflichtfeld">*</abbr>
          </label>
          <select
            id="contact-anlass"
            aria-required
            aria-invalid={errors.anlass ? true : undefined}
            aria-describedby={errors.anlass ? "contact-anlass-error" : undefined}
            value={form.anlass}
            onChange={set("anlass")}
            style={fieldStyle(errors.anlass)}
          >
            <option value="">Bitte auswählen …</option>
            <option value="Hochzeit">Hochzeit</option>
            <option value="Firmenfeier">Firmenfeier</option>
            <option value="Event / Sonstige">Event / Sonstige</option>
            <option value="Ball / Gala">Ball / Gala</option>
            <option value="Presse / Kooperation">Presse / Kooperation</option>
          </select>
          {errors.anlass && <span id="contact-anlass-error" role="alert" style={errorStyle}>{errors.anlass}</span>}
        </div>

        {/* Nachricht */}
        <div className="sm:col-span-2">
          <label htmlFor="contact-nachricht" style={labelStyle}>
            Nachricht <abbr title="Pflichtfeld" aria-label="Pflichtfeld">*</abbr>
          </label>
          <textarea
            id="contact-nachricht"
            rows={5}
            maxLength={FIELD_LIMITS.nachricht}
            aria-required
            aria-invalid={errors.nachricht ? true : undefined}
            aria-describedby={errors.nachricht ? "contact-nachricht-error" : undefined}
            placeholder={`z. B. Wir heiraten am 20. September ${beispielJahr} im Glücksgarten in Waldstein, ca. 80 Gäste, suchen eine Band für Empfang und Abendprogramm, geplante Spieldauer ca. 4 Stunden…`}
            value={form.nachricht}
            onChange={set("nachricht")}
            style={{
              ...fieldStyle(errors.nachricht),
              resize: "vertical",
              minHeight: "120px",
            }}
          />
          {errors.nachricht && <span id="contact-nachricht-error" role="alert" style={errorStyle}>{errors.nachricht}</span>}
        </div>
      </div>

      {/* Honeypot: für Menschen und Screenreader unsichtbar, Bots füllen es oft trotzdem aus */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", top: "-9999px" }}>
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={set("website")}
        />
      </div>

      <div style={{ marginTop: "2rem" }}>
        <button
          type="submit"
          aria-disabled={submitting ? true : undefined}
          onClick={(e) => { if (submitting) e.preventDefault(); }}
          className="btn-cta"
          style={{
            background: "var(--color-amber)",
            color: "#000",
            border: "none",
            borderRadius: "0.5rem",
            padding: "0.875rem 2.5rem",
            fontSize: "1rem",
            fontWeight: 600,
            fontFamily: "var(--font-ui)",
            cursor: submitting ? "not-allowed" : "pointer",
            opacity: submitting ? 0.7 : 1,
            minHeight: "44px",
            transition: "background 0.2s",
          }}
        >
          {submitting ? "Wird gesendet …" : "Anfrage senden"}
        </button>
        <p style={{ marginTop: "0.875rem", fontSize: "0.8125rem", color: "var(--color-text-muted)", fontFamily: "var(--font-ui)" }}>
          Wir verwenden deine Angaben nur, um deine Anfrage zu beantworten. Mehr dazu in
          unserer{" "}
          <a href="/datenschutz" style={{ color: "var(--color-text-muted)", textDecoration: "underline" }}>
            Datenschutzerklärung
          </a>
          .
        </p>
      </div>
    </form>
  );
}
