/**
 * Figtree (die Überschriftenschrift der Seite) für die Vorschaubilder.
 * Liefert null, wenn Google Fonts nicht rechtzeitig antwortet; dann wird
 * die Standardschrift verwendet.
 */
export async function ladeOgSchrift(): Promise<ArrayBuffer | null> {
  try {
    const signal = AbortSignal.timeout(3000)
    const css = await fetch(
      'https://fonts.googleapis.com/css2?family=Figtree:wght@700&display=swap',
      { headers: { 'User-Agent': 'Mozilla/5.0' }, signal }
    ).then((r) => r.text())
    const match = css.match(/url\((https:\/\/fonts\.gstatic\.com[^)]+)\)/)
    if (!match?.[1]) return null
    const antwort = await fetch(match[1], { signal })
    return antwort.ok ? await antwort.arrayBuffer() : null
  } catch {
    return null
  }
}
