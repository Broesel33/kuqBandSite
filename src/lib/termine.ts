import type { Termin } from "@/data/termine";

/** So viele Tage nach dem Auftritt bleibt ein Termin noch sichtbar. */
const NACHLAUF_TAGE = 7;

/** Heutiges Kalenderdatum in Österreich als "YYYY-MM-DD" (nicht UTC). */
export function heuteInWien(jetzt: Date = new Date()): string {
  const teile = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Vienna",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(jetzt);
  const teil = (typ: Intl.DateTimeFormatPartTypes) => teile.find((p) => p.type === typ)?.value;
  return `${teil("year")}-${teil("month")}-${teil("day")}`;
}

/**
 * Teilt die Termine in kommende (ab heute) und kürzlich vergangene, die noch
 * bis einschließlich 7 Tage nach ihrem Datum gezeigt werden. Ältere fallen weg.
 */
export function sichtbareTermine(termine: Termin[], heute: string = heuteInWien()) {
  // Reine Kalenderrechnung in UTC, damit die Zeitumstellung keine Rolle spielt
  const grenze = new Date(`${heute}T00:00:00Z`);
  grenze.setUTCDate(grenze.getUTCDate() - NACHLAUF_TAGE);
  const grenzeISO = grenze.toISOString().slice(0, 10);

  return {
    kommende: termine.filter((t) => t.dateISO >= heute),
    vergangene: termine.filter((t) => t.dateISO < heute && t.dateISO >= grenzeISO),
  };
}

/** Kalenderdatum des Endes: Endet der Auftritt nach Mitternacht, ist es der Folgetag. */
export function endDatumISO(dateISO: string, startTime: string, endTime: string): string {
  if (endTime > startTime) return dateISO;
  const tag = new Date(`${dateISO}T00:00:00Z`);
  tag.setUTCDate(tag.getUTCDate() + 1);
  return tag.toISOString().slice(0, 10);
}
