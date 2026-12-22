import Image from 'next/image';
import Link from 'next/link';
import AudioButton from './AudioButton';
import WhatsAppIcon from './WhatsAppIcon';

interface HeroSectionProps {
  headline: string;
  subline: string;
  eyebrow?: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  contactBar?: boolean;
  photoAlt: string;
}

export default function HeroSection({
  headline,
  subline,
  eyebrow,
  primaryCta,
  secondaryCta,
  contactBar = false,
  photoAlt,
}: HeroSectionProps) {
  const trustBadge = (
    <p
      className="text-sm font-medium"
      style={{ color: 'var(--color-amber-on-dark)', fontFamily: 'var(--font-ui)' }}
    >
      Über 200 Auftritte seit 2014
    </p>
  );

  return (
    <section
      className="relative w-full md:min-h-[max(600px,calc(100svh-68px))] overflow-hidden flex items-start md:items-center"
      style={{ backgroundColor: 'var(--color-dark)' }}
      aria-label={eyebrow ? `${eyebrow}: ${headline}` : headline}
    >
      {/* ── MOBILE ── */}
      <div className="md:hidden relative w-full flex flex-col">
        {/* TOP: Eyebrow + Headline + Subline */}
        <div className="px-8 pt-7 pb-2 flex flex-col gap-2.5">
          {eyebrow && (
            <p
              aria-hidden="true"
              className="hero-item hero-delay-0 text-sm font-medium"
              style={{ color: 'var(--color-amber-on-dark)', fontFamily: 'var(--font-ui)' }}
            >
              {eyebrow}
            </p>
          )}
          <h1 className="hero-item hero-delay-1 flex flex-col items-start gap-4 text-white">
            <Image
              src="/logo-hero.png"
              alt="Kreiz & Quer"
              width={973}
              height={946}
              priority
              sizes="360px"
              className="h-[112px] w-auto"
            />
            <span className="text-[28px] font-semibold" style={{ fontFamily: 'var(--font-headline)', lineHeight: 1.1 }}>
              Live-Band aus der Steiermark
            </span>
          </h1>
          <p
            className="hero-item hero-delay-2 text-base"
            style={{ color: 'rgba(255,255,255,0.88)', fontFamily: 'var(--font-body)', lineHeight: 1.65 }}
          >
            {subline}
          </p>
          <div className="hero-item hero-delay-3 mt-1">
          <Link
            href={primaryCta.href}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[10px] font-semibold min-h-[48px] btn-cta"
            style={{ backgroundColor: 'var(--color-amber)', color: '#000', fontFamily: 'var(--font-ui)' }}
          >
            {primaryCta.label}
          </Link>
          </div>
        </div>

        {/* Foto, darunter die weiteren Knöpfe. Kein Text liegt über dem Bild. */}
        <div className="relative h-[320px] mt-1">
          <div className="buehnenlicht" aria-hidden="true" />
          <Image
            src="/band.webp"
            alt={photoAlt}
            fill
            className="object-cover object-top"
            priority
            sizes="100vw"
            placeholder="blur"
            blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxIiBoZWlnaHQ9IjEiPjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiMwZjJhMmUiLz48L3N2Zz4="
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'linear-gradient(to top, var(--color-dark) 0px, transparent 72px)' }}
            aria-hidden="true"
          />
        </div>
        <div className="px-8 pb-6 pt-3 flex flex-col gap-2">
            <div className="hero-item hero-delay-3">{trustBadge}</div>
            <div className="hero-item hero-delay-4 flex flex-wrap items-center gap-3 mt-1 pt-2 border-t border-white/10">
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-[10px] font-semibold text-white border border-white/50 min-h-[48px] hover:border-white hover:bg-white/10 transition-colors"
                  style={{ fontFamily: 'var(--font-ui)', background: 'transparent' }}
                >
                  {secondaryCta.label}
                </Link>
              )}
              <AudioButton />
            </div>
            {contactBar && (
              <div
                className="hero-item hero-delay-5 flex flex-wrap items-center gap-x-4 gap-y-1 pt-3 border-t border-white/10"
                aria-label="Direkte Kontaktmöglichkeiten"
              >
                <a
                  href="tel:+436802378954"
                  className="flex items-center gap-2 text-sm min-h-[44px] transition-colors hover:text-white"
                  style={{ color: 'var(--color-text-muted-on-dark)', fontFamily: 'var(--font-ui)' }}
                >
                  <span className="material-symbols-outlined text-base" aria-hidden="true">phone</span>
                  <span>+43 680 23 78 95 4</span>
                </a>
                <a
                  href="https://wa.me/436802378954"
                  className="flex items-center gap-2 text-sm min-h-[44px] transition-colors hover:text-white"
                  style={{ color: 'var(--color-text-muted-on-dark)', fontFamily: 'var(--font-ui)' }}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp — öffnet in neuem Tab"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span aria-hidden="true">WhatsApp</span>
                  <span className="sr-only">öffnet in neuem Tab</span>
                </a>
              </div>
            )}
          </div>
      </div>

      {/* ── DESKTOP: Bandfoto rechts ── */}
      <div
        className="hero-item hero-delay-2 hidden md:block absolute right-0 top-6 bottom-6 w-[45%]"
      >
        <div className="buehnenlicht" aria-hidden="true" />
        <Image
          src="/band.webp"
          alt={photoAlt}
          fill
          className="object-contain object-center"
          priority
          sizes="45vw"
          style={{ position: 'absolute', zIndex: 1 }}
          placeholder="blur"
          blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxIiBoZWlnaHQ9IjEiPjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiMwZjJhMmUiLz48L3N2Zz4="
        />
      </div>

      {/* ── DESKTOP: Textinhalt links ── */}
      <div className="hidden md:block relative w-full max-w-screen-xl mx-auto px-8 py-8">
        <div className="w-[52%] flex flex-col gap-4">
          {eyebrow && (
            <p
              aria-hidden="true"
              className="hero-item hero-delay-0 text-sm font-medium"
              style={{ color: 'var(--color-amber-on-dark)', fontFamily: 'var(--font-ui)' }}
            >
              {eyebrow}
            </p>
          )}
          <h1 className="hero-item hero-delay-1 flex flex-col items-start gap-4 text-white">
            <Image
              src="/logo-hero.png"
              alt="Kreiz & Quer"
              width={973}
              height={946}
              priority
              sizes="360px"
              className="h-[clamp(170px,30vh,330px)] w-auto"
            />
            <span className="text-3xl lg:text-4xl font-semibold" style={{ fontFamily: 'var(--font-headline)', lineHeight: 1.1 }}>
              Live-Band aus der Steiermark
            </span>
          </h1>
          <p
            className="hero-item hero-delay-2 text-xl max-w-[36rem] -mt-2"
            style={{ color: 'var(--color-text-muted-on-dark)', fontFamily: 'var(--font-body)', lineHeight: 1.7 }}
          >
            {subline}
          </p>
          <div className="hero-item hero-delay-3">{trustBadge}</div>
          <div className="hero-item hero-delay-4 flex flex-wrap items-center gap-4 mt-1">
            <Link
              href={primaryCta.href}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-[10px] font-semibold min-h-[48px] btn-cta"
              style={{ backgroundColor: 'var(--color-amber)', color: '#000', fontFamily: 'var(--font-ui)' }}
            >
              {primaryCta.label}
            </Link>
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-[10px] font-semibold text-white border border-white/50 hover:border-white hover:bg-white/10 transition-colors min-h-[48px]"
                style={{ fontFamily: 'var(--font-ui)', background: 'transparent' }}
              >
                {secondaryCta.label}
              </Link>
            )}
            <AudioButton />
          </div>
          {contactBar && (
            <div
              className="hero-item hero-delay-5 flex flex-wrap items-center gap-x-6 gap-y-3 mt-1 pt-6 border-t border-white/10"
              aria-label="Direkte Kontaktmöglichkeiten"
            >
              <a
                href="tel:+436802378954"
                className="flex items-center gap-2 text-sm transition-colors min-h-[44px] hover:text-white"
                style={{ color: 'var(--color-text-muted-on-dark)', fontFamily: 'var(--font-ui)' }}
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">phone</span>
                <span>+43 680 23 78 95 4</span>
              </a>
              <a
                href="https://wa.me/436802378954"
                className="flex items-center gap-2 text-sm transition-colors min-h-[44px] hover:text-white"
                style={{ color: 'var(--color-text-muted-on-dark)', fontFamily: 'var(--font-ui)' }}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp — öffnet in neuem Tab"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span aria-hidden="true">WhatsApp</span>
                <span className="sr-only">öffnet in neuem Tab</span>
              </a>
              <a
                href="mailto:kontakt@kreizundquer.at"
                className="flex items-center gap-2 text-sm transition-colors min-h-[44px] hover:text-white"
                style={{ color: 'var(--color-text-muted-on-dark)', fontFamily: 'var(--font-ui)' }}
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">mail</span>
                <span>kontakt@kreizundquer.at</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
