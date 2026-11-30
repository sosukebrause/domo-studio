import { ReactNode, useId } from 'react';
import { EditorialImage } from './EditorialImage';

export type YukataPatternType = 'asanoha' | 'seigaiha' | 'shippo';

interface PageHeroBannerProps {
  kicker: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  pattern: YukataPatternType;
  tone?: 'sumi' | 'indigo';
  rightSlot?: ReactNode;
}

function YukataSvgPattern({
  pattern,
  patternId,
}: {
  pattern: YukataPatternType;
  patternId: string;
}) {
  if (pattern === 'seigaiha') {
    return (
      <svg
        aria-hidden="true"
        className="w-full h-full opacity-[0.2]"
      >
        <defs>
          <pattern
            id={patternId}
            width="80"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            {/* Seigaiha scalloped ocean waves */}
            <circle cx="40" cy="40" r="38" fill="none" stroke="#EAE4D9" strokeWidth="1" />
            <circle cx="40" cy="40" r="28" fill="none" stroke="#EAE4D9" strokeWidth="0.9" />
            <circle cx="40" cy="40" r="18" fill="none" stroke="#EAE4D9" strokeWidth="0.8" />
            <circle cx="40" cy="40" r="8" fill="none" stroke="#EAE4D9" strokeWidth="0.8" />
            <circle cx="0" cy="20" r="38" fill="none" stroke="#EAE4D9" strokeWidth="1" />
            <circle cx="0" cy="20" r="28" fill="none" stroke="#EAE4D9" strokeWidth="0.9" />
            <circle cx="0" cy="20" r="18" fill="none" stroke="#EAE4D9" strokeWidth="0.8" />
            <circle cx="80" cy="20" r="38" fill="none" stroke="#EAE4D9" strokeWidth="1" />
            <circle cx="80" cy="20" r="28" fill="none" stroke="#EAE4D9" strokeWidth="0.9" />
            <circle cx="80" cy="20" r="18" fill="none" stroke="#EAE4D9" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    );
  }

  if (pattern === 'shippo') {
    return (
      <svg
        aria-hidden="true"
        className="w-full h-full opacity-[0.2]"
      >
        <defs>
          <pattern
            id={patternId}
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            {/* Shippo-tsunagi interlocking seven-treasures circles */}
            <circle cx="32" cy="32" r="32" fill="none" stroke="#EAE4D9" strokeWidth="1" />
            <circle cx="0" cy="0" r="32" fill="none" stroke="#EAE4D9" strokeWidth="1" />
            <circle cx="64" cy="0" r="32" fill="none" stroke="#EAE4D9" strokeWidth="1" />
            <circle cx="0" cy="64" r="32" fill="none" stroke="#EAE4D9" strokeWidth="1" />
            <circle cx="64" cy="64" r="32" fill="none" stroke="#EAE4D9" strokeWidth="1" />
            <circle cx="32" cy="32" r="4" fill="none" stroke="#EAE4D9" strokeWidth="0.75" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    );
  }

  // Default: Asanoha (classic geometric hemp-leaf yukata motif)
  return (
    <svg
      aria-hidden="true"
      className="w-full h-full opacity-[0.18]"
    >
      <defs>
        <pattern
          id={patternId}
          width="60"
          height="52"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M30 0 L60 17.3 L60 52 L30 34.6 L0 52 L0 17.3 Z"
            fill="none"
            stroke="#EAE4D9"
            strokeWidth="0.85"
          />
          <path
            d="M30 0 L30 34.6 M0 17.3 L60 17.3 M0 52 L30 17.3 L60 52 M30 0 L0 34.6 M30 0 L60 34.6"
            fill="none"
            stroke="#EAE4D9"
            strokeWidth="0.75"
          />
          <path
            d="M0 17.3 L30 34.6 L60 17.3"
            fill="none"
            stroke="#EAE4D9"
            strokeWidth="0.75"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

export function PageHeroBanner({
  kicker,
  title,
  description,
  image,
  imageAlt,
  pattern,
  tone = 'indigo',
  rightSlot,
}: PageHeroBannerProps) {
  const uid = useId().replace(/:/g, '');
  const patternId = `yukata_${pattern}_${uid}`;

  const baseBg = tone === 'sumi' ? 'bg-[#1A1917]' : 'bg-[#15243B]';
  const scrimClass =
    tone === 'sumi'
      ? 'bg-gradient-to-r from-[#1A1917]/95 via-[#1A1917]/75 to-[#1A1917]/40'
      : 'bg-gradient-to-r from-[#15243B]/95 via-[#1D3557]/72 to-[#15243B]/38';

  return (
    <section
      className={`relative overflow-hidden border-b border-[#2E2C28]/20 ${baseBg}`}
    >
      {/* Muted editorial background photograph (0% at 33% -> full at 66%-100%) */}
      <div aria-hidden="true" className="absolute inset-0 mask-photo-right pointer-events-none">
        <EditorialImage
          src={image}
          alt={imageAlt}
          className="w-full h-full object-cover opacity-50 saturate-75 scale-[1.01]"
        />
      </div>

      {/* Measured contrast scrim */}
      <div aria-hidden="true" className={`absolute inset-0 ${scrimClass}`} />

      {/* Traditional Japanese yukata print motif (full at 0%-33% -> 0% at 66%) */}
      <div aria-hidden="true" className="absolute inset-0 mask-yukata-left pointer-events-none">
        <YukataSvgPattern pattern={pattern} patternId={patternId} />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className={`${rightSlot ? 'lg:col-span-8' : 'lg:col-span-9'} space-y-4`}>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D6CEBE]">
              {kicker}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-medium text-white leading-[1.09] tracking-tight [text-wrap:balance]">
              {title}
            </h1>
            <p className="text-base sm:text-lg text-[#E4DED3] leading-relaxed max-w-2xl pt-1">
              {description}
            </p>
          </div>

          {rightSlot && (
            <div className="lg:col-span-4 lg:text-right">{rightSlot}</div>
          )}
        </div>
      </div>
    </section>
  );
}
