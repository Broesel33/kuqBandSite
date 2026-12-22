import { ImageResponse } from 'next/og'
import { readFileSync } from 'fs'
import { join } from 'path'
import { ladeOgSchrift } from '@/lib/ogSchrift'

export const OG_GROESSE = { width: 1200, height: 630 }

const FOTO_BREITE = 510
const FOTO_HOEHE = Math.round((FOTO_BREITE * 1008) / 620)

function pngAusPublic(datei: string): string {
  return `data:image/png;base64,${readFileSync(join(process.cwd(), 'public', datei)).toString('base64')}`
}

/**
 * Gemeinsames Vorschaubild für geteilte Links: links der Bandname mit dem
 * goldenen Und-Zeichen aus dem Logo, rechts die Band vor einem Lichtschein.
 * Das Foto bleibt ohne Abdunklung, damit alle vier gleich gut zu sehen sind.
 */
export async function erzeugeOgBild({
  oberzeile,
  text,
  fusszeile,
}: {
  oberzeile?: string
  text: string
  fusszeile: string
}) {
  const schrift = await ladeOgSchrift()

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          backgroundColor: '#0f2a2e',
          backgroundImage:
            'radial-gradient(circle at 78% 52%, #2a6269 0%, #1a4247 28%, #0f2a2e 56%)',
          position: 'relative',
          fontFamily: schrift ? 'Figtree' : 'sans-serif',
        }}
      >
        {/* Unten angeschnitten, oben mit Luft über den Köpfen */}
        <img
          src={pngAusPublic('og-band.png')}
          width={FOTO_BREITE}
          height={FOTO_HOEHE}
          style={{ position: 'absolute', right: 24, top: 44 }}
        />

        <div
          style={{
            position: 'absolute',
            left: 64,
            top: 0,
            width: 580,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          {oberzeile && (
            <div style={{ display: 'flex', fontSize: 26, color: '#ffc54d', marginBottom: 20 }}>
              {oberzeile}
            </div>
          )}

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              fontSize: 92,
              color: '#ffffff',
              lineHeight: 1,
              marginBottom: 28,
            }}
          >
            Kreiz
            <img
              src={pngAusPublic('und.png')}
              width={83}
              height={102}
              style={{ margin: '0 18px' }}
            />
            Quer
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: 32,
              color: '#e3ecec',
              lineHeight: 1.35,
              marginBottom: 28,
            }}
          >
            {text}
          </div>

          <div style={{ display: 'flex', fontSize: 26, color: oberzeile ? '#b9d3d6' : '#ffc54d' }}>
            {fusszeile}
          </div>
        </div>
      </div>
    ),
    {
      ...OG_GROESSE,
      fonts: schrift ? [{ name: 'Figtree', data: schrift, weight: 700 as const }] : [],
    }
  )
}
