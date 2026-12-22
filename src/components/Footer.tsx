import { site } from '../data/site';
import { formatHour } from '../lib/time';
import { En, Icon, Logo, Phone, Picture } from './ui';

/** Joins neighbouring days that share the same hours into one row. */
const hourGroups = site.hours.reduce<{ from: string; to: string; open: string; close: string }[]>((groups, h) => {
  const last = groups.at(-1);
  if (last && last.open === h.open && last.close === h.close) last.to = h.label;
  else groups.push({ from: h.label, to: h.label, open: h.open, close: h.close });
  return groups;
}, []);

export function ClosingBand() {
  return (
    <section aria-labelledby="closing-title" className="relative bg-[linear-gradient(to_bottom,var(--color-cream)_55%,var(--color-ink)_55%)] pt-10">
      <div className="shell">
        <div className="relative grid items-center gap-2 rounded-[2rem] bg-peach px-6 pb-8 md:grid-cols-2 md:rounded-[2.750rem] md:px-12 md:pb-0">
          <Picture name="bag" alt="كيس طلبات مع بطاطا وبرغر" className="mx-auto -mt-12 h-auto w-full max-w-sm md:-mt-16 md:mb-4 md:max-w-md" />
          <div className="text-center md:py-10 md:text-start">
            <h2 id="closing-title" className="text-5xl text-balance md:text-6xl">جوعان؟ رنّ علينا.</h2>
            <a href={`tel:${site.phones[0]}`} className="btn mt-5 min-h-14 bg-ink px-9 text-lg text-cream hover:bg-red"><Icon name="phone" /> اتصل <Phone number={site.phones[0]} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const link = 'inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline';
  return (
    <footer className="bg-ink pt-14 pb-10 text-cream">
      <div className="shell grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.300fr_1.300fr_1.500fr_1fr]">
        <div>
          <Logo className="text-peach" />
          <p className="mt-2"><En className="text-cream/80">{site.tagline}</En></p>
        </div>
        <div>
          <h2 className="mb-2 text-2xl text-orange">العنوان</h2>
          <p>{site.address}</p>
          <a href={site.mapUrl} target="_blank" rel="noopener" className={link}><Icon name="pin" /> افتح الموقع</a>
        </div>
        <div>
          <h2 className="mb-2 text-2xl text-orange">الدوام</h2>
          <dl className="space-y-1">
            {hourGroups.map((g) => (
              <div key={g.from} className="flex flex-wrap justify-between gap-x-4">
                <dt>{g.from === g.to ? g.from : `${g.from} – ${g.to}`}</dt>
                <dd><bdi dir="ltr">{formatHour(g.open)} – {formatHour(g.close)}</bdi></dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="mb-1 text-2xl text-orange">احكي معنا</h2>
          <ul>
            {site.phones.map((p) => <li key={p}><a href={`tel:${p}`} className={link}><Icon name="phone" /> <Phone number={p} /></a></li>)}
            <li><a href={site.instagram.url} target="_blank" rel="noopener" className={link}><span className="sr-only">إنستغرام </span><Icon name="instagram" /> <En>{site.instagram.handle}</En></a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
