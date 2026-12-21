import Link from 'next/link';

interface ServiceCardProps {
  /** Wird nicht angezeigt; bleibt für bestehende Aufrufe erhalten. */
  icon?: string;
  title: string;
  description: string;
  linkHref: string;
  linkLabel: string;
  variant?: 'light' | 'dark' | 'mid';
}

/** Eine Zeile der Leistungsliste. Die ganze Zeile ist anklickbar. */
export default function ServiceCard({ title, description, linkHref, linkLabel }: ServiceCardProps) {
  return (
    <article
      className="group relative grid gap-3 py-8 md:grid-cols-[minmax(0,5fr)_minmax(0,5fr)_auto] md:items-center md:gap-10 md:py-10"
      style={{ borderTop: '2px solid var(--color-text)' }}
    >
      <h3
        className="text-3xl md:text-4xl lg:text-5xl font-semibold"
        style={{ color: 'var(--color-text)', fontFamily: 'var(--font-headline)' }}
      >
        <Link href={linkHref} className="after:absolute after:inset-0">
          {title}
        </Link>
      </h3>
      <p
        className="text-base leading-relaxed max-w-[52ch]"
        style={{ color: 'var(--color-text-secondary)', fontFamily: 'var(--font-body)' }}
      >
        {description}
      </p>
      <span
        className="justify-self-start rounded-[10px] border-2 px-4 py-2 text-sm font-semibold transition-colors group-hover:bg-[var(--color-text)] group-hover:text-white"
        style={{ borderColor: 'var(--color-text)', fontFamily: 'var(--font-ui)' }}
      >
        {linkLabel}
      </span>
    </article>
  );
}
