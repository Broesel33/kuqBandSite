import { erzeugeOgBild, OG_GROESSE } from '@/lib/ogBild'

export const size = OG_GROESSE
export const contentType = 'image/png'

export default function Image() {
  return erzeugeOgBild({
    text: 'Live-Musik für Hochzeiten, Events und Bälle in ganz Österreich',
    fusszeile: 'Über 200 Auftritte seit 2014',
  })
}
