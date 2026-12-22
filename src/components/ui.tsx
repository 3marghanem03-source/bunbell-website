import type { CSSProperties, ReactNode } from 'react';
import { imageSize, siteImage, suppliedImage, type SiteImage } from '../lib/images';

/** English text or numbers inside the right-to-left page. */
export const En = ({ children, className }: { children: ReactNode; className?: string }) => (
  <bdi dir="ltr" lang="en" className={className}>{children}</bdi>
);

export const Phone = ({ number }: { number: string }) => <bdi dir="ltr">{number}</bdi>;

type PictureProps = { name: SiteImage; alt: string; className?: string; style?: CSSProperties; eager?: boolean };
export const Picture = ({ name, alt, className = '', style, eager }: PictureProps) => (
  <img
    src={siteImage(name)}
    alt={alt}
    width={imageSize[name][0]}
    height={imageSize[name][1]}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
    decoding="async"
    draggable={false}
    className={`object-contain ${className}`}
    style={style}
  />
);

const RINGS = [46, 68, 90];
/** The brand's ringing-bell arcs: three broken rings that travel outward while `play` is on. */
export function BellArcs({ play, className = '', style, width = 3 }: { play?: boolean; className?: string; style?: CSSProperties; width?: number }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className={`arcs ${play ? 'arcs-play' : ''} ${className}`} style={style} strokeWidth={width}>
      {RINGS.map((r, i) => {
        const c = 2 * Math.PI * r;
        const dash = [0.3, 0.05, 0.1, 0.05].map((part) => (part * c).toFixed(1)).join(' ');
        return <g key={r}><circle cx="100" cy="100" r={r} strokeDasharray={dash} transform={`rotate(${-54 + i * 14} 100 100)`} /></g>;
      })}
    </svg>
  );
}

/** Uses public/images/logo.* when supplied; until then, a drawn version of the B inside broken arcs. */
export function Logo({ className = '' }: { className?: string }) {
  const src = suppliedImage('logo');
  if (src) return <img src={src} alt="BUNBELL" width={132} height={48} className="h-12 w-auto max-w-36 rounded-xl bg-cream object-contain px-2 py-1" />;
  return (
    <span dir="ltr" lang="en" className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 64 64" className="size-11" aria-hidden="true">
        <path d="M23 17h11c6 0 9 3 9 7.500c0 3-1.500 5-4 6c3.500 1 5.500 3.500 5.500 7.500c0 6-4 9-10 9H23zm7 6v5h3c2 0 3-1 3-2.500S35 23 33 23zm0 11v7h4c2 0 3.300-1.200 3.300-3.500S36 34 34 34z" fill="currentColor" fillRule="evenodd" />
        <path d="M15.500 19a21 21 0 0 0 0 26M50 19a21 21 0 0 1 0 26M9 13.500a30 30 0 0 0-1.500 34M56 13.500a30 30 0 0 1 1.500 34" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" />
      </svg>
      <span className="font-menu text-2xl leading-none tracking-wide">BUNBELL</span>
    </span>
  );
}

const ICONS = {
  cart: 'M6 8h12l1 12H5L6 8zM9 8V7a3 3 0 0 1 6 0v1',
  close: 'M6 6l12 12M18 6L6 18',
  menu: 'M4 7h16M4 12h16M4 17h16',
  forward: 'M19 12H5M11 6l-6 6 6 6', // points left: "forward" in Arabic
  phone: 'M6 3h3l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z',
  pin: 'M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z',
  trash: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13M10 11v5M14 11v5',
  instagram: 'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17 7h.01',
  chat: 'M4 20l1.300-4A8.500 8.500 0 1 1 8.500 19L4 20zM9 10h6M9 13.500h4',
};
export const Icon = ({ name, className = 'size-5' }: { name: keyof typeof ICONS; className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.900" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={ICONS[name]} />
  </svg>
);

export const Chili = () => (
  <svg viewBox="0 0 24 24" className="size-6 shrink-0" role="img" aria-label="حار">
    <path d="M15.500 7.500c3 .2 4.500 2 4 4.500C18.500 17 11 21 3.500 20.500c-.8 0-.9-1-.2-1.200C8.500 17.800 11 14.500 12 10c.4-1.700 1.700-2.600 3.500-2.500z" fill="#B71903" />
    <path d="M15.800 8c0-2.500 1-4 3-4.800" stroke="#4C7D1E" strokeWidth="2.200" strokeLinecap="round" fill="none" />
  </svg>
);

/** Curved red, orange and brown stripes for a panel corner. */
export const CornerStripes = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 200 200" className={`pointer-events-none absolute ${className}`} fill="none" strokeWidth="13" aria-hidden="true">
    <circle cx="0" cy="0" r="150" stroke="#98421A" />
    <circle cx="0" cy="0" r="131" stroke="#FB8604" />
    <circle cx="0" cy="0" r="112" stroke="#FDD5AA" />
  </svg>
);

/** Brush-stroke band behind an offer title. */
export const Brush = ({ children, className = '', color = 'text-orange' }: { children: ReactNode; className?: string; color?: string }) => (
  <span className={`relative isolate inline-block px-7 py-2 ${className}`}>
    <svg viewBox="0 0 400 90" preserveAspectRatio="none" className={`absolute inset-0 -z-10 h-full w-full ${color}`} aria-hidden="true">
      <path fill="currentColor" d="M14 20C70 9 150 13 228 9c62-3 120-5 158 1l-10 8 20 5-14 9 12 12-13 8 9 11-22 7 6 9c-72 8-150 2-222 7-46 3-96 5-136 0l10-8-24-6 15-9L3 52l15-8L4 33l18-6z" />
    </svg>
    {children}
  </span>
);
