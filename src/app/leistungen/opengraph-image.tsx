import { erzeugeOgBild, OG_GROESSE } from '@/lib/ogBild'

export const size = OG_GROESSE
export const contentType = 'image/png'

export default function Image() {
  return erzeugeOgBild({
    oberzeile: 'Hochzeiten · Events · Bälle',
    text: 'Live-Musik für jeden Anlass, individuell geplant und 100 % live gespielt.',
    fusszeile: 'Vollband oder Duo, österreichweit',
  })
}
