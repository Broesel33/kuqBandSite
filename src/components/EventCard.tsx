import Image from 'next/image';
import Link from 'next/link';
import type { GalerieEvent } from '@/data/galerie';
import { cloudinaryUrl } from '@/lib/cloudinary';

export default function EventCard({ event }: { event: GalerieEvent }) {
  return (
    <Link
      href={`/galerie/${event.slug}`}
      className="group block relative overflow-hidden rounded-2xl"
      style={{ aspectRatio: '4/3', display: 'block' }}
      aria-label={`${event.title}, ${event.dateLabel} — ${event.mediaCount} Fotos & Videos ansehen`}
    >
      <Image
        src={cloudinaryUrl(event.previewImage, { width: 1200, crop: 'fill', gravity: 'auto', aspectRatio: '4:3' })}
        alt={event.previewAlt}
        fill
        className="object-cover"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to bottom, rgba(28,36,37,0.15) 0%, transparent 35%, rgba(28,36,37,0.8) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Date badge */}
      <span
        className="absolute top-4 left-4"
        style={{
          backgroundColor: 'var(--color-amber)',
          color: '#000',
          fontFamily: 'var(--font-ui)',
          fontSize: '0.8125rem',
          fontWeight: 500,
          letterSpacing: '0.01em',
          padding: '0.25rem 0.625rem',
          borderRadius: '6px',
        }}
        aria-hidden="true"
      >
        {event.dateLabel}
      </span>

      {/* Title + count */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <h2
          style={{
            fontFamily: 'var(--font-headline)',
            fontSize: 'clamp(1.125rem, 2.5vw, 1.375rem)',
            fontWeight: 600,
            color: '#ffffff',
            lineHeight: 1.25,
            marginBottom: '0.375rem',
          }}
        >
          {event.title}
        </h2>
        <p
          style={{
            fontFamily: 'var(--font-ui)',
            fontSize: '0.8125rem',
            color: 'rgba(255,255,255,0.85)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.375rem',
          }}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '16px' }} aria-hidden="true">
            photo_library
          </span>
          {`${event.mediaCount} Fotos & Videos`}
        </p>
      </div>

    </Link>
  );
}
