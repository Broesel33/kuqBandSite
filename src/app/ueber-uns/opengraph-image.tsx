import { erzeugeOgBild, OG_GROESSE } from '@/lib/ogBild'

export const size = OG_GROESSE
export const contentType = 'image/png'

export default function Image() {
  return erzeugeOgBild({
    oberzeile: 'Die Band',
    text: 'Vier Musiker. Ein Sound. Lern Manu, Robert, Steph und Gabs kennen.',
    fusszeile: '4 Musiker · gegründet 2014 · Steiermark',
  })
}
