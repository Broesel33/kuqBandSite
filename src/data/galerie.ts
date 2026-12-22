export type MediaType = 'image' | 'video';

export interface GalerieMedia {
  /** Cloudinary public ID */
  publicId: string;
  alt: string;
  type: MediaType;
}

export interface GalerieEvent {
  slug: string;
  title: string;
  dateLabel: string;
  /** Cloudinary public ID for the preview image */
  previewImage: string;
  previewAlt: string;
  mediaCount: number;
  media: GalerieMedia[];
}

export const galerieEvents: GalerieEvent[] = [
  {
    slug: 'rintpark-frohnleiten-2026',
    title: 'Eröffnung Rintpark Frohnleiten',
    dateLabel: '09. Mai 2026',
    previewImage: 'galerie/20260509_Rintpark/img_1',
    previewAlt: 'Kreiz & Quer live bei der Eröffnung des Rintparks Frohnleiten',
    mediaCount: 9,
    media: [
      { publicId: 'galerie/20260509_Rintpark/img_1', alt: 'Robert singt und spielt die grüne E-Gitarre, dahinter Gabs am Bass, beide mit schwarzen Hosenträgern', type: 'image' },
      { publicId: 'galerie/20260509_Rintpark/img_2', alt: 'Gabs spielt mit geschlossenen Augen seinen weißen E-Bass, einen Ohrhörer im Ohr', type: 'image' },
      { publicId: 'galerie/20260509_Rintpark/img_3', alt: 'Manu singt mit Sonnenbrille zur akustischen Gitarre, rechts dahinter Steph am Schlagzeug', type: 'image' },
      { publicId: 'galerie/20260509_Rintpark/img_4', alt: 'Robert an der grünen E-Gitarre, den Blick auf die Saiten gerichtet, vor ihm Mikrofon und Tablethalter', type: 'image' },
      { publicId: 'galerie/20260509_Rintpark/img_5', alt: 'Die Band auf der Bühne vor einer Glasfront: Gabs, Robert, Manu mit einem Lächeln und Steph am Schlagzeug', type: 'image' },
      { publicId: 'galerie/20260509_Rintpark/img_6', alt: 'Kreiz & Quer in voller Besetzung beim Spielen, in der Mitte Manu am Mikrofon', type: 'image' },
      { publicId: 'galerie/20260509_Rintpark/img_7', alt: 'Steph am schwarzen Schlagzeug, mit Brille und Drumstick in der Hand, den Blick zur Seite', type: 'image' },
      { publicId: 'galerie/20260509_Rintpark/img_8', alt: 'Manu steht singend mit der rotbraunen Akustikgitarre am Mikrofon, daneben die Bassdrum', type: 'image' },
      { publicId: 'galerie/20260509_Rintpark/steiermark', alt: 'Kreiz & Quer live: Video von der Eröffnung Rintpark Frohnleiten, Mai 2026', type: 'video' },
    ],
  },
];

/** Bildbeschreibung zu einem Galeriefoto, damit sie nur an einer Stelle steht. */
export function galerieAlt(publicId: string): string {
  const media = galerieEvents.flatMap((event) => event.media).find((m) => m.publicId === publicId);
  return media?.alt ?? '';
}
