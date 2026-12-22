import type { ReactNode } from 'react';
import type { Drawing } from '../data/menu';

const topBun = (y: number) => (
  <>
    <path d={`M46 ${y}c0-26 22-40 54-40s54 14 54 40z`} />
    <path d={`M78 ${y - 24}l5 3M98 ${y - 30}l5 2M120 ${y - 24}l4 4M88 ${y - 13}l5 1M110 ${y - 14}l5 2`} />
  </>
);
const bottomBun = (y: number) => <path d={`M46 ${y}h108c0 12-6 17-16 17H62c-10 0-16-5-16-17z`} />;
const wavy = (y: number) => <path d={`M42 ${y}c7 8 13 8 19 0s13-8 19 0 13 8 20 0 13-8 19 0 13 8 19 0 13-8 20 0`} />;
const pattyAt = (y: number) => <rect x="44" y={y} width="112" height="12" rx="6" />;

/** A stack drawn from the bottom up, so one, two or three patties line up by themselves. */
function burger(patties: number) {
  const parts: ReactNode[] = [];
  let y = 112;
  parts.push(<g key="b">{bottomBun(y)}</g>);
  for (let i = 0; i < patties; i++) {
    y -= 16;
    parts.push(<g key={i}>{pattyAt(y)}<path d={`M58 ${y - 4}h84l-12 0-10 9-10-9`} /></g>);
    y -= 6;
  }
  parts.push(<g key="w">{wavy(y - 4)}</g>, <g key="t">{topBun(y - 12)}</g>);
  return <g transform={patties === 3 ? 'translate(11 8) scale(.89)' : `translate(0 ${(patties - 3) * 9 + 3})`}>{parts}</g>;
}

const spiral = (x: number, y: number, r: number) => `M${x} ${y}m${r} 0a${r} ${r} 0 1 0-${r} ${r}a${r * 0.65} ${r * 0.65} 0 1 0-${r * 0.6}-${r * 0.7}`;
const blob = (x: number, y: number) => (
  <g transform={`translate(${x} ${y})`} key={`${x}-${y}`}>
    <path d="M-20 2c-3-12 8-17 19-16 13 0 23 5 21 16-2 10-11 13-21 12-11 0-17-3-19-12z" />
    <path d="M-9-3l4 2M4-6l4 3M-3 5l5 1" />
  </g>
);

const art: Record<Drawing, ReactNode> = {
  'burger-1': burger(1),
  'burger-2': burger(2),
  'burger-3': burger(3),
  toast: (
    <>
      <path d="M48 56c-6-2-8-7-8-12 0-9 7-14 17-14h86c10 0 17 5 17 14 0 5-2 10-8 12z" />
      <path d="M62 40l9 8M82 38l10 10M104 38l10 10M126 38l9 8" />
      {wavy(64)}
      {pattyAt(74)}
      <path d="M52 92h96l-14 0-11 9-11-9" />
      <path d="M46 98h108v11c0 6-4 9-10 9H56c-6 0-10-3-10-9z" />
    </>
  ),
  chicken: (
    <>
      {topBun(58)}
      {wavy(66)}
      <path d="M40 84c-3-7 4-11 9-9 4-6 12-5 15-1 5-5 13-4 16 0 5-5 13-5 17 0 5-5 13-4 16 0 5-5 13-4 16 1 5-4 13-2 14 3 7-1 11 5 8 10 4 6-1 11-7 10-4 5-12 4-15 1-5 5-13 4-16 0-5 4-13 4-17 0-5 5-13 4-16 0-5 4-12 4-15-1-6 3-13 1-14-4-8 1-13-4-11-10z" />
      <path d="M66 84l5 2M90 82l5 3M114 84l5-2M134 86l4 2" />
      {bottomBun(107)}
    </>
  ),
  wrap: (
    <>
      <path d="M58 116L36 74c-4-8 0-15 8-18l74-31c9-4 18 0 22 8l3 7c4 9 0 17-8 21z" />
      <path d="M118 25c-8 3-8 15-3 25 5 9 13 15 20 11" />
      <path d="M124 36c5-3 9 1 8 5M127 48c4 1 7-1 7-4M76 43l22 47M36 74l66 6" />
      <path d="M94 118h66c6 0 9-4 8-9l-4-13c-2-6-6-8-11-6" />
      <ellipse cx="96" cy="107" rx="8" ry="12" />
    </>
  ),
  boneless: (
    <>
      {[[62, 66], [104, 54], [84, 92]].map(([x, y]) => blob(x, y))}
      <path d="M124 86h46l-6 25c-1 4-4 6-8 6h-18c-4 0-7-2-8-6z" />
      <ellipse cx="147" cy="86" rx="23" ry="7" />
      <path d="M139 86c4 3 9 3 13 0" />
    </>
  ),
  fries: (
    <>
      <path d="M62 60c20 14 56 14 76 0l-9 58H71z" />
      <path d="M68 63l-7-34 9-2 7 40M82 68l-3-48h10l1 50M95 70l2-54h10l-2 54M110 69l7-46 9 2-8 42M124 65l10-30 9 3-10 24" />
      <path d="M69 88c18 9 44 9 62 0" />
    </>
  ),
  curly: (
    <>
      <path d={[spiral(66, 58, 18), spiral(104, 46, 19), spiral(140, 60, 17), spiral(86, 74, 14), spiral(122, 76, 13)].join('')} />
      <path d="M38 84h124c-2 20-16 34-36 34H74c-20 0-34-14-36-34z" />
      <path d="M52 100h96" />
    </>
  ),
  sticks: (
    <g transform="translate(9 0)">
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`rotate(${-24 + i * 6} ${54 + i * 26} 74)`}>
          <rect x={45 + i * 26} y="32" width="18" height="72" rx="9" />
          <path d={`M${51 + i * 26} 48l5 3M${50 + i * 26} 66l6-2M${52 + i * 26} 84l5 3`} />
        </g>
      ))}
      <path d="M23 116h136" />
    </g>
  ),
  balls: (
    <>
      {[[62, 96], [100, 96], [138, 96], [81, 65], [119, 65], [100, 35]].map(([x, y]) => (
        <g key={`${x}${y}`}><circle cx={x} cy={y} r="18" /><path d={`M${x - 8} ${y - 6}l4 3M${x + 3} ${y - 8}l4 2M${x - 3} ${y + 6}l5 1`} /></g>
      ))}
    </>
  ),
  nuggets: <>{[[62, 88], [104, 96], [144, 84], [84, 56], [126, 52]].map(([x, y]) => blob(x, y))}</>,
  'zinger-box': (
    <>
      <path d="M40 74h120l-10 44H50zM40 74l12-44h96l12 44" />
      {[[74, 66], [112, 62], [136, 70]].map(([x, y]) => blob(x, y))}
      <path d="M58 92h84" />
    </>
  ),
  salad: (
    <>
      <path d="M36 74h128c0 26-22 44-48 44H84c-26 0-48-18-48-44z" />
      <path d="M46 74c-4-14 6-24 18-20 2-14 18-20 28-10 8-12 28-10 32 4 14-6 30 6 26 26" />
      <path d="M64 54c4 6 6 12 6 20M92 44c0 10-2 20-4 30M124 48c-4 8-8 16-8 26" />
      <rect x="98" y="56" width="13" height="13" rx="2" transform="rotate(16 104 62)" />
      <rect x="134" y="58" width="12" height="12" rx="2" transform="rotate(-14 140 64)" />
    </>
  ),
  long: (
    <>
      <path d="M26 72c0-22 20-32 42-32h64c22 0 42 10 42 32z" />
      <path d="M62 54l9 6M88 50l9 6M114 50l9 6M138 54l8 6" />
      <path d="M22 80c8 8 14 8 20 0s14-8 20 0 14 8 20 0 14-8 20 0 14 8 20 0 14-8 20 0 14 8 20 0 12-6 16 0" />
      <path d="M28 92h144c0 14-10 20-24 20H52c-14 0-24-6-24-20z" />
    </>
  ),
  box: (
    <>
      <path d="M30 78h140l-9 40H39zM42 78l8-52h100l8 52" />
      <path d="M50 78c0-14 8-20 20-20s20 6 20 20M110 78c0-14 8-20 20-20s20 6 20 20M46 84h48M106 84h48" />
      <path d="M92 58V38h5v18M100 54V34h5v22M108 58V40h5v14" />
      <path d="M56 102h88" />
    </>
  ),
  'cookie-dark': <Cookies dark />,
  'cookie-white': <Cookies />,
};

function Cookies({ dark = false }: { dark?: boolean }) {
  return (
    <>
      <path d="M112 38a36 36 0 1 1 6 68" />
      <circle cx="80" cy="76" r="38" />
      <g fill={dark ? 'currentColor' : 'none'}>
        {[[66, 58], [92, 62], [62, 84], [84, 82], [100, 88], [78, 102]].map(([x, y]) => (
          <rect key={`${x}${y}`} x={x - 5} y={y - 5} width="10" height="9" rx="3" transform={`rotate(${x} ${x} ${y})`} />
        ))}
        <rect x="128" y="54" width="10" height="9" rx="3" />
        <rect x="132" y="80" width="10" height="9" rx="3" />
      </g>
    </>
  );
}

export const LineArt = ({ drawing, className }: { drawing: Drawing; className?: string }) => (
  <svg viewBox="0 0 200 140" className={className} fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {art[drawing]}
  </svg>
);

/** Very faint burgers and fries behind a section. */
export function LinePattern({ id, className = '' }: { id: string; className?: string }) {
  return (
    <svg className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden="true">
      <defs>
        <pattern id={id} width="340" height="300" patternUnits="userSpaceOnUse" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-10 70 60) scale(.75)">{art['burger-2']}</g>
          <g transform="translate(180 20) rotate(12 70 60) scale(.7)">{art.fries}</g>
          <g transform="translate(20 165) rotate(8 70 60) scale(.68)">{art.curly}</g>
          <g transform="translate(185 165) rotate(-9 70 60) scale(.72)">{art['burger-1']}</g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
