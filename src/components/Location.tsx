import { site } from '../data/site';
import { ammanTime, currentShift, formatHour } from '../lib/time';
import { useNow } from '../lib/useNow';
import { CornerStripes, Icon, Phone } from './ui';

export function OpenBadge() {
  const now = useNow();
  const open = now && currentShift(now);
  return (
    <p className="min-h-9">
      {now && (
        <span className={`inline-flex min-h-9 items-center gap-2 rounded-full px-4 font-bold ${open ? 'bg-orange text-ink' : 'bg-ink text-cream'}`}>
          <span className={`size-2.5 rounded-full ${open ? 'bg-ink' : 'border-2 border-cream'}`} aria-hidden="true" />
          {open ? 'مفتوح الآن' : 'مغلق الآن'}
        </span>
      )}
    </p>
  );
}

export function Location() {
  const now = useNow();
  // After midnight the running shift is still yesterday's, so that is the row to highlight.
  const today = now && (currentShift(now)?.day ?? ammanTime(now).day);

  return (
    <section id="location" tabIndex={-1} aria-labelledby="location-title" className="shell pb-24 outline-none">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 id="location-title" className="text-6xl text-ink md:text-7xl">وين تلاقينا</h2>
          <p className="mt-4 max-w-md text-xl leading-loose font-medium md:text-2xl md:leading-loose">{site.address}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={site.mapUrl} target="_blank" rel="noopener" className="btn bg-red text-white hover:bg-red-deep"><Icon name="pin" /> افتح الموقع</a>
            <a href={`tel:${site.phones[0]}`} className="btn border-2 border-ink hover:bg-ink hover:text-cream"><Icon name="phone" /> <Phone number={site.phones[0]} /></a>
          </div>
        </div>

        <div data-rise className="relative isolate overflow-hidden rounded-[2rem] bg-white p-6 shadow-card md:p-9">
          <CornerStripes className="top-0 left-0 -z-10 w-32 md:w-40" />
          <h3 className="mb-2 text-4xl text-rust">ساعات الدوام</h3>
          <OpenBadge />
          <dl className="mt-4">
            {site.hours.map((h) => (
              <div key={h.day} className={`flex min-h-11 items-center justify-between gap-4 rounded-xl px-3 ${h.day === today ? 'bg-peach font-bold' : ''}`}>
                <dt>{h.label}</dt>
                <dd><bdi dir="ltr">{formatHour(h.open)} – {formatHour(h.close)}</bdi></dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
