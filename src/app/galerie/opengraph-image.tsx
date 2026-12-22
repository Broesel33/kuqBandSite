import { erzeugeOgBild, OG_GROESSE } from '@/lib/ogBild'

export const size = OG_GROESSE
export const contentType = 'image/png'

export default function Image() {
  return erzeugeOgBild({
    oberzeile: 'Eindrücke & Momente',
    text: 'Bilder und Impressionen von unseren Auftritten in ganz Österreich.',
    fusszeile: 'Fotos · Live-Momente · seit 2014',
  })
}
