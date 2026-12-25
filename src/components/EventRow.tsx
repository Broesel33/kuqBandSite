"use client";

import { endDatumISO } from "@/lib/termine";

interface EventRowProps {
  dateISO: string;
  eventName: string;
  venue: string;
  startTime?: string;
  timeApprox?: boolean;
  endTime?: string;
  eintritt?: number;
  note?: string;
  /** Auftritt liegt in der Vergangenheit: Hinweis statt Kalender-Knopf */
  vorbei?: boolean;
}

// dateISO ist ein reines Kalenderdatum ("YYYY-MM-DD") ohne Zeitzone. Über
// Date.UTC + timeZone: "UTC" bleibt das Kalenderdatum unabhängig davon
// erhalten, in welcher Zeitzone Server oder Browser gerade laufen.
function formatDatePart(dateISO: string, options: Intl.DateTimeFormatOptions): string {
  const [year, month, day] = dateISO.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat("de-AT", { ...options, timeZone: "UTC" }).format(date);
}

// Gleiche Offset-Ermittlung wie im Event-JSON-LD auf der Termine-Seite:
// UTC-Offset für Europa/Wien am jeweiligen Datum (Sommer +02:00, Winter +01:00).
function wienerOffset(dateISO: string): string {
  const mittag = new Date(`${dateISO}T12:00:00Z`);
  const teil = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Vienna",
    timeZoneName: "longOffset",
  })
    .formatToParts(mittag)
    .find((p) => p.type === "timeZoneName")?.value;
  return teil?.replace("GMT", "") || "+01:00";
}

function toIcsUtcStamp(date: Date): string {
  return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}

function nextDayCompact(dateISO: string): string {
  const [year, month, day] = dateISO.split("-").map(Number);
  const next = new Date(Date.UTC(year, month - 1, day + 1));
  return next.toISOString().slice(0, 10).replace(/-/g, "");
}

function icsEscape(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

const EVENT_DURATION_HOURS = 3;

function buildIcsDataUri(props: EventRowProps): string {
  const { dateISO, eventName, venue, startTime, endTime, note } = props;
  const uid = `${dateISO}-${eventName}`.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  let dtStart: string;
  let dtEnd: string;
  if (startTime) {
    const start = new Date(`${dateISO}T${startTime}:00${wienerOffset(dateISO)}`);
    const endISO = endTime ? endDatumISO(dateISO, startTime, endTime) : dateISO;
    const end = endTime
      ? new Date(`${endISO}T${endTime}:00${wienerOffset(endISO)}`)
      : new Date(start.getTime() + EVENT_DURATION_HOURS * 60 * 60 * 1000);
    dtStart = `DTSTART:${toIcsUtcStamp(start)}`;
    dtEnd = `DTEND:${toIcsUtcStamp(end)}`;
  } else {
    dtStart = `DTSTART;VALUE=DATE:${dateISO.replace(/-/g, "")}`;
    dtEnd = `DTEND;VALUE=DATE:${nextDayCompact(dateISO)}`;
  }

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Kreiz & Quer//Termine//DE",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${uid}@kreizundquer.at`,
    `DTSTAMP:${toIcsUtcStamp(new Date())}`,
    dtStart,
    dtEnd,
    `SUMMARY:${icsEscape(`Kreiz & Quer live: ${eventName}`)}`,
    `LOCATION:${icsEscape(venue)}`,
    ...(note ? [`DESCRIPTION:${icsEscape(note)}`] : []),
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join("\r\n"))}`;
}

export default function EventRow({
  dateISO,
  eventName,
  venue,
  startTime,
  timeApprox,
  endTime,
  eintritt,
  note,
  vorbei = false,
}: EventRowProps) {
  const day = formatDatePart(dateISO, { day: "2-digit" });
  const monthShort = formatDatePart(dateISO, { month: "short" });
  const year = formatDatePart(dateISO, { year: "numeric" });
  const weekday = formatDatePart(dateISO, { weekday: "short" });
  // Ausgeschrieben für Screenreader, z. B. "Samstag, 30. Jänner 2027"
  const fullDate = formatDatePart(dateISO, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const timeLabel = startTime ? `ab ${timeApprox ? "ca. " : ""}${startTime}${endTime ? ` bis ${endTime}` : ""} Uhr` : undefined;
  const eintrittLabel =
    eintritt === undefined
      ? undefined
      : eintritt === 0
        ? "Eintritt frei"
        : `Eintritt: ${new Intl.NumberFormat("de-AT", { style: "currency", currency: "EUR" }).format(eintritt)}`;
  const icsHref = buildIcsDataUri({ dateISO, eventName, venue, startTime, timeApprox, endTime, note });
  const icsFileName = `${eventName.replace(/[^a-zA-Z0-9]+/g, "-")}.ics`;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        padding: '1rem 1.25rem',
        borderRadius: '12px',
        marginBottom: '0.5rem',
        backgroundColor: 'var(--color-surface)',
        border: '1px solid var(--color-hairline)',
      }}
    >
      {/* Calendar tile */}
      <time
        dateTime={dateISO}
        style={{
          flexShrink: 0,
          width: '3.5rem',
          borderRadius: '0.5rem',
          overflow: 'hidden',
          border: '1px solid var(--color-hairline)',
          textAlign: 'center',
          userSelect: 'none',
        }}
      >
        {/* Screenreader lesen das ausgeschriebene Datum, die Kachel ist nur fürs Auge */}
        <span className="sr-only">{fullDate}</span>
        <div aria-hidden="true" style={{ backgroundColor: 'var(--color-amber)', padding: '0.25rem 0' }}>
          <span style={{
            display: 'block',
            fontSize: '0.8125rem',
            fontWeight: 500,
            letterSpacing: '0.01em',
            color: '#000',
            fontFamily: 'var(--font-ui)',
          }}>
            {monthShort}
          </span>
        </div>
        <div aria-hidden="true" style={{ backgroundColor: 'var(--color-surface)', padding: '0.25rem 0 0.25rem' }}>
          <span style={{
            display: 'block',
            fontSize: '1.375rem',
            fontWeight: 600,
            lineHeight: 1,
            color: 'var(--color-text)',
            fontFamily: 'var(--font-headline)',
          }}>
            {day}
          </span>
          <span style={{
            display: 'block',
            fontSize: '0.8125rem',
            fontWeight: 500,
            letterSpacing: '0.01em',
            color: 'var(--color-text-secondary)',
            fontFamily: 'var(--font-ui)',
            marginTop: '0.125rem',
          }}>
            {weekday}
          </span>
          <span style={{
            display: 'block',
            fontSize: '0.8125rem',
            fontWeight: 500,
            color: 'var(--color-text-secondary)',
            fontFamily: 'var(--font-ui)',
            fontVariantNumeric: 'tabular-nums',
          }}>
            {year}
          </span>
        </div>
      </time>

      {/* Event info — takes all remaining space */}
      <div style={{ flex: 1, minWidth: 0 }}>
        {/* Row 1: event name */}
        <p style={{
          fontFamily: 'var(--font-headline)',
          fontWeight: 600,
          fontSize: '1rem',
          color: 'var(--color-text)',
          margin: 0,
        }}>
          {eventName}
        </p>
        {vorbei && (
          <p style={{
            fontFamily: 'var(--font-ui)',
            fontSize: '0.8125rem',
            fontWeight: 600,
            color: 'var(--color-text-muted)',
            margin: '0.125rem 0 0',
          }}>
            Schon vorbei
          </p>
        )}
        {/* Row 2: venue */}
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.875rem',
          color: 'var(--color-text-secondary)',
          margin: '0.25rem 0 0',
          display: 'flex',
          alignItems: 'center',
          gap: '0.375rem',
        }}>
          <span
            className="material-symbols-outlined"
            aria-hidden="true"
            style={{ fontSize: '16px', color: 'var(--color-text-muted)' }}
          >
            location_on
          </span>
          {venue}
        </p>
        {/* Row 3: time (optional) */}
        {timeLabel && (
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.875rem',
            color: 'var(--color-text-secondary)',
            margin: '0.25rem 0 0',
            display: 'flex',
            alignItems: 'center',
            gap: '0.375rem',
          }}>
            <span
              className="material-symbols-outlined"
              aria-hidden="true"
              style={{ fontSize: '16px', color: 'var(--color-text-muted)' }}
            >
              schedule
            </span>
            {timeLabel}
          </p>
        )}
        {/* Row 4: Eintritt (optional) */}
        {eintrittLabel && (
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.875rem',
            color: 'var(--color-text-secondary)',
            margin: '0.25rem 0 0',
          }}>
            {eintrittLabel}
          </p>
        )}
        {/* Row 5: note (optional) */}
        {note && (
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.8125rem',
            color: 'var(--color-text-muted)',
            margin: '0.25rem 0 0',
          }}>
            {note}
          </p>
        )}
      </div>

      {/* Zum Kalender hinzufügen — bei vergangenen Auftritten sinnlos */}
      {!vorbei && (
      <a
        href={icsHref}
        download={icsFileName}
        aria-label={`${eventName} am ${fullDate} zum Kalender hinzufügen`}
        title="Zum Kalender hinzufügen"
        style={{
          flexShrink: 0,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '2.75rem',
          height: '2.75rem',
          borderRadius: '8px',
          border: '1px solid var(--color-border)',
          color: 'var(--color-text-secondary)',
          textDecoration: 'none',
        }}
      >
        <span
          className="material-symbols-outlined"
          aria-hidden="true"
          style={{ fontSize: '1.25rem' }}
        >
          calendar_month
        </span>
      </a>
      )}
    </div>
  );
}
