import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { categories, menu, type MenuItem } from '../data/menu';
import { formatPrice, optionPrice } from '../lib/cart';
import { suppliedImage } from '../lib/images';
import { prefersReducedMotion, scrollToY } from '../lib/scroll';
import { useCart } from './CartContext';
import { LineArt, LinePattern } from './LineArt';
import { OptionPicker } from './OptionPicker';
import { Chili, En } from './ui';

const FILTERS = ['All', ...categories];
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export const needsSheet = (item: MenuItem) => Boolean(item.choices || item.mealUpgrade || item.textChoice);

function Card({ item, hidden }: { item: MenuItem; hidden: boolean }) {
  const { add, setSheet } = useCart();
  const [option, setOption] = useState(item.options?.[0].name);
  const photo = item.image ?? suppliedImage(`menu/${item.id}`);

  const onAdd = () => {
    if (needsSheet(item)) setSheet({ item, option });
    else add({ itemId: item.id, option, choices: {}, meal: false, text: '' }, item.name);
  };

  return (
    <li data-flip-id={item.id} hidden={hidden} className="flex flex-col rounded-3xl bg-white p-3 shadow-card [&[hidden]]:hidden">
      <div className="relative overflow-hidden rounded-2xl bg-peach">
        {photo ? (
          <img src={photo} alt="" width={800} height={560} loading="lazy" decoding="async" className="aspect-[10/7] h-auto w-full object-cover" />
        ) : (
          <LineArt drawing={item.drawing} className="aspect-[10/7] h-auto w-full p-5 text-rust" />
        )}
        <button
          type="button"
          onClick={onAdd}
          aria-haspopup={needsSheet(item) ? 'dialog' : undefined}
          className="absolute end-0 bottom-0 flex min-h-12 items-center rounded-ss-2xl bg-red px-5 font-bold text-white transition-colors hover:bg-red-deep focus-visible:-outline-offset-4"
        >
          أضف +<span className="sr-only"> <En>{item.name}</En></span>
        </button>
      </div>
      <div className="flex grow flex-col px-1.5 pt-4 pb-1.5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="flex items-center gap-1 font-menu text-[1.350rem] leading-snug uppercase"><En className="text-end">{item.name}</En>{item.spicy && <Chili />}</h3>
          <En className="shrink-0 pt-0.5 font-menu text-[1.350rem] leading-snug text-red">{formatPrice(optionPrice(item, option))}</En>
        </div>
        {item.description && <p className="mt-1 text-start text-sm text-ink/75"><En>{item.description}</En></p>}
        {item.options && (
          <div className="mt-auto pt-3">
            {item.options.length === 1 ? (
              <En className="inline-flex min-h-11 items-center rounded-full bg-cream px-4 text-sm font-bold">{item.options[0].name}</En>
            ) : (
              <OptionPicker name={`card-${item.id}`} label={`حجم ${item.name}`} values={item.options.map((o) => o.name)} value={option} onChange={setOption} />
            )}
          </div>
        )}
      </div>
    </li>
  );
}

export function Menu() {
  const [filter, setFilter] = useState('All');
  const [clip, setClip] = useState<string>();
  const section = useRef<HTMLElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLUListElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const flip = useRef<{ kill: () => void } | null>(null);

  // A second row of pills in the active colours is clipped to the selected one, so only clip-path animates.
  useIsoLayoutEffect(() => {
    const measure = () => {
      const el = row.current?.children[FILTERS.indexOf(filter)] as HTMLElement | undefined;
      if (!el || !row.current) return;
      const right = row.current.offsetWidth - el.offsetLeft - el.offsetWidth;
      setClip(`inset(0px ${right}px 0px ${el.offsetLeft}px round 999px)`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(row.current!);
    return () => observer.disconnect();
  }, [filter]);
  useEffect(() => () => flip.current?.kill(), []);

  const choose = async (next: string, pill: HTMLElement) => {
    if (next === filter) return;
    const strip = pill.closest('.pills')!;
    const delta = pill.getBoundingClientRect().left + pill.offsetWidth / 2 - strip.clientWidth / 2;
    strip.scrollBy({ left: delta, behavior: prefersReducedMotion() ? 'instant' : 'smooth' });

    const { Flip, ScrollTrigger, gsap } = await import('../lib/gsap');
    flip.current?.kill();
    const cards = [...grid.current!.children];
    gsap.set(cards, { clearProps: 'transform,opacity,position,top,left,width,height' });
    const state = Flip.getState(cards);
    flushSync(() => setFilter(next));
    // Deep in a long list, a short category would leave the visitor below the menu; bring its top back first.
    const start = top.current!.getBoundingClientRect().top + window.scrollY - 64;
    if (window.scrollY > start) scrollToY(start, true);
    ScrollTrigger.refresh();
    if (prefersReducedMotion()) return;
    flip.current = Flip.from(state, {
      duration: 0.5,
      ease: 'power2.inOut',
      absoluteOnLeave: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.4, clearProps: 'opacity,transform' }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.92, duration: 0.25 }),
    });
  };

  const pill = 'flex min-h-11 items-center rounded-full border px-5 font-menu text-base whitespace-nowrap uppercase';
  return (
    <section ref={section} id="menu" tabIndex={-1} aria-labelledby="menu-title" className="relative pt-14 pb-20 outline-none">
      <LinePattern id="menu-pattern" className="text-rust/[.055]" />
      <h2 id="menu-title" className="relative pb-3 text-center text-6xl text-ink md:text-7xl">المنيو</h2>

      <div ref={top} />
      <div className="sticky top-16 z-30 bg-cream/95">
        <div className="pills overflow-x-auto px-4 py-3">
          <div role="group" aria-label="فلترة المنيو" className="relative mx-auto w-max">
            <div ref={row} className="relative flex gap-2">
              {FILTERS.map((c) => (
                <button key={c} type="button" aria-pressed={c === filter} onClick={(e) => choose(c, e.currentTarget)} className={`${pill} ${c === filter && !clip ? 'border-red bg-red text-white' : 'border-ink/40 hover:bg-peach'}`}>
                  <En>{c}</En>
                </button>
              ))}
            </div>
            {clip && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex gap-2 bg-red text-white transition-[clip-path] duration-400 ease-out" style={{ clipPath: clip }}>
                {FILTERS.map((c) => <span key={c} className={`${pill} border-transparent`}><En>{c}</En></span>)}
              </div>
            )}
          </div>
        </div>
      </div>

      <ul ref={grid} className="shell relative mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {menu.map((item) => <Card key={item.id} item={item} hidden={filter !== 'All' && item.category !== filter} />)}
      </ul>
    </section>
  );
}
