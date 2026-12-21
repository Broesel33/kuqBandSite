import Image from 'next/image';
import PlaceholderImage from './PlaceholderImage';

interface MemberCardProps {
  name: string;
  instrument: string;
  bio: string;
  photoSrc?: string;
  photoAlt: string;
}

export default function MemberCard({
  name,
  instrument,
  bio,
  photoSrc,
  photoAlt,
}: MemberCardProps) {
  return (
    <article
      className="flex flex-col sm:flex-row sm:items-start rounded-2xl overflow-hidden"
      style={{
        backgroundColor: 'var(--color-warm-gray)',
        border: '1px solid var(--color-hairline)',
      }}
    >
      {/* Photo area — 3:4 aspect ratio (portrait) */}
      <div
        className="relative w-full aspect-[3/4] sm:w-2/5 sm:shrink-0"
        style={{ backgroundColor: 'var(--color-warm-gray)' }}
      >
        {photoSrc ? (
          <Image
            src={photoSrc}
            alt={photoAlt}
            fill
            className="object-cover object-top"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 40vw, 20vw"
          />
        ) : (
          <PlaceholderImage
            alt={photoAlt}
            variant="light"
            className="w-full h-full"
          />
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2 p-5 sm:flex-1">
        {/* Instrument label */}
        <p
          className="text-sm font-medium"
          style={{ color: 'var(--color-amber-text)', fontFamily: 'var(--font-ui)' }}
        >
          {instrument}
        </p>

        {/* Name */}
        <h3
          className="text-xl font-semibold leading-snug"
          style={{ color: 'var(--color-text)', fontFamily: 'var(--font-headline)' }}
        >
          {name}
        </h3>

        {/* Bio */}
        <p
          className="text-base leading-relaxed"
          style={{ color: 'var(--color-text-secondary)', fontFamily: 'var(--font-body)' }}
        >
          {bio}
        </p>
      </div>
    </article>
  );
}
