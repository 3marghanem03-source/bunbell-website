import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { SiteImage } from '../lib/images';
import { scrollToY, whenEngaged } from '../lib/scroll';
import { BellArcs, Icon, Picture } from './ui';

type Float = { src: string; at: CSSProperties; size: string; drift: number };
type Step = {
  heading: string;
  line: string;
  bg: string;
  text: string;
  accent: string;
  layer: SiteImage;
  /** Centre of the layer above the centre of the bottom bun, in thousandths of the stack height. */
  rise: number;
  side: 'start' | 'end' | 'split';
  floats: Float[];
};

const f = (src: string, left: string, top: string, size: string, drift: number): Float => ({ src: `${import.meta.env.BASE_URL}illustrations/float-${src}.svg`, at: { left, top }, size, drift });

const STEPS: Step[] = [
  { heading: 'البداية من الخبز', line: 'طري من جوا، ومحمّص من برا.', bg: 'bg-cream', text: 'text-ink', accent: 'text-rust', layer: 'layer-bun-bottom', rise: 0, side: 'start',
    floats: [f('crumbs', '24%', '26%', 'w-14 md:w-24', -90), f('crumbs', '68%', '20%', 'w-10 md:w-16', -50), f('bun', '12%', '62%', 'w-20 md:w-40', -140), f('crumbs', '62%', '76%', 'w-12 md:w-20', -110)] },
  { heading: 'لحمة على الصاج', line: 'أطراف مقرمشة وقلب طري.', bg: 'bg-ink', text: 'text-cream', accent: 'text-orange', layer: 'layer-patty', rise: 172, side: 'end',
    floats: [f('beef', '74%', '20%', 'w-20 md:w-36', -120), f('beef', '82%', '58%', 'w-24 md:w-48', -70), f('beef', '20%', '18%', 'w-16 md:w-24', -150)] },
  { heading: 'جبنة سايحة', line: 'بتدوب قبل ما توصلك.', bg: 'bg-orange on-orange', text: 'text-ink', accent: 'text-ink', layer: 'layer-cheese', rise: 228, side: 'start',
    floats: [f('cheese', '14%', '24%', 'w-20 md:w-44', -130), f('cheese', '22%', '66%', 'w-14 md:w-28', -60), f('cheese', '72%', '15%', 'w-14 md:w-24', -90)] },
  { heading: 'الطازة', line: 'خس وبندورة وبصل.', bg: 'bg-red', text: 'text-cream', accent: 'text-peach', layer: 'layer-fresh', rise: 326, side: 'end',
    floats: [f('tomato', '78%', '18%', 'w-16 md:w-36', -120), f('leaf', '86%', '56%', 'w-16 md:w-36', -70), f('onion', '72%', '72%', 'w-14 md:w-28', -150), f('leaf', '20%', '16%', 'w-12 md:w-24', -90)] },
  { heading: 'آخر لمسة', line: 'الصوص بيجمع كل النكهات.', bg: 'bg-ink', text: 'text-cream', accent: 'text-orange', layer: 'layer-sauce', rise: 396, side: 'split',
    floats: [f('drop', '30%', '30%', 'w-7 md:w-12', -100), f('drop', '66%', '30%', 'w-5 md:w-9', -150), f('drop', '70%', '16%', 'w-6 md:w-7', -60)] },
  { heading: 'جاهز. رنّ الجرس!', line: 'اختار برغرك من المنيو.', bg: 'bg-cream', text: 'text-ink', accent: 'text-red', layer: 'layer-bun-top', rise: 642, side: 'start', floats: [] },
];

/** Timeline length. Step i is fully settled at time i; the rest is a hold before the page moves on. */
const LENGTH = 5.5;

const MenuButton = ({ onFocus }: { onFocus?: () => void }) => (
  <a href="#menu" onFocus={onFocus} className="btn mt-5 bg-red text-lg text-white hover:bg-red-deep">شوف المنيو <Icon name="forward" /></a>
);

function StepText({ step, index, onFocus }: { step: Step; index: number; onFocus: () => void }) {
  if (step.side === 'split') {
    const [first, second] = step.heading.split(' ');
    return (
      <div data-text className="absolute inset-0">
        <p className="absolute start-[56%] top-[13svh] rounded-full border border-orange px-5 py-1 font-medium text-orange md:top-[17svh] md:text-lg">الصوص</p>
        {/* Each word sits at the outer edge; its line runs inward and ends behind the burger. */}
        <h3 className="absolute start-[5vw] end-[14vw] top-[58svh] flex items-center justify-between text-[19vw] leading-tight md:start-[4vw] md:end-[calc(1.500vw+3.500rem)] md:top-[60svh] md:-translate-y-1/2 md:text-[10vw]">
          <span>{first}</span>{' '}
          <span aria-hidden="true" className="mx-[1.500vw] hidden h-px grow bg-gold md:block" />
          <span>{second}</span>
        </h3>
        {/* Phone: the lines climb from the words up to the burger. */}
        <span className="absolute top-[45svh] right-[17vw] h-[14svh] w-px bg-gold md:hidden" />
        <span className="absolute top-[45svh] left-[27vw] h-[14svh] w-px bg-gold md:hidden" />
        <p className="absolute inset-x-6 top-[77svh] text-center text-xl md:top-[84svh] md:text-2xl">{step.line}</p>
      </div>
    );
  }
  return (
    <div className={`absolute inset-x-12 top-[59svh] text-center md:inset-x-auto md:top-1/2 md:w-[21vw] md:-translate-y-1/2 md:text-start ${step.side === 'start' ? 'md:start-[4.500vw]' : 'md:end-[calc(1.500vw+3.500rem)]'}`}>
     <div data-text>
      <p className={`font-display text-2xl leading-tight md:text-4xl ${step.accent}`} aria-hidden="true">{index + 1}</p>
      <h3 className="text-[2.750rem] leading-[1.2] md:text-[clamp(2.250rem,4.900vw,5.500rem)]">{step.heading}</h3>
      <p className="mt-2 text-xl md:text-2xl">{step.line}</p>
      {index === STEPS.length - 1 && <MenuButton onFocus={onFocus} />}
     </div>
    </div>
  );
}

export function LayersScene() {
  const scene = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = scene.current!;
    let cancelled = false;
    let cleanup = () => {};

    // Layers wait far above the screen, so native lazy loading would fetch each one only as it falls.
    const preload = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      preload.disconnect();
      root.querySelectorAll('img').forEach((img) => {
        img.loading = 'eager';
        img.decode().catch(() => {});
      });
    }, { rootMargin: '150% 0px' });
    preload.observe(root);

    whenEngaged().then(() => import('../lib/gsap')).then(({ gsap }) => {
      if (cancelled) return;
      const mm = gsap.matchMedia(root);
      cleanup = () => mm.revert();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const pick = gsap.utils.selector(root);
        const layers = pick<HTMLElement>('[data-layer]');
        const panels = pick<HTMLElement>('[data-panel]');
        const stack = pick('[data-stack]');
        const stream = pick('[data-stream]');
        const above = () => -window.innerHeight * 1.05;

        // The first bun lands while the section scrolls into place.
        gsap.timeline({ scrollTrigger: { trigger: root, start: 'top 75%', end: 'top top', scrub: true, invalidateOnRefresh: true } })
          .fromTo(layers[0], { y: () => above() * 0.6, rotation: -7 }, { y: 0, rotation: 0, ease: 'power1.in', duration: 1 });

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: root, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true,
            onUpdate: (self) => setActive(Math.max(0, Math.min(STEPS.length - 1, Math.floor(self.progress * LENGTH + 0.4)))),
          },
        });
        // A lone bun sits higher and larger; the stack moves down into place as it grows.
        tl.fromTo(stack, { yPercent: -27, scale: 1.12 }, { yPercent: 0, scale: 1, duration: 5 }, 0);

        STEPS.forEach((step, i) => {
          if (step.floats.length) tl.fromTo(panels[i].querySelectorAll('[data-float]'), { y: 0 }, { y: (_, el) => Number(el.dataset.float), duration: 1.6 }, i - (i ? 0.75 : 0));
          if (!i) return;
          const start = i - 0.75;
          const land = start + 0.6;
          tl.fromTo(panels[i], { clipPath: 'inset(100% 0% 0% 0% round 50vw 50vw 0vw 0vw)' }, { clipPath: 'inset(0% 0% 0% 0% round 0vw 0vw 0vw 0vw)', duration: 0.5, ease: 'power1.inOut' }, start);
          tl.fromTo(panels[i].querySelector('[data-text]'), { y: 90 }, { y: 0, duration: 0.6, ease: 'power2.out' }, start + 0.1);

          if (step.layer === 'layer-sauce') {
            gsap.set(layers[i], { y: 0 });
            tl.fromTo(stream, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.3, ease: 'power1.in' }, start + 0.15);
            tl.fromTo(layers[i], { clipPath: 'inset(0% 50% 60% 50%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.35, ease: 'power1.out' }, start + 0.42);
            tl.to(stream, { clipPath: 'inset(100% 0% 0% 0%)', duration: 0.25, ease: 'power1.in' }, i + 0.2);
            return;
          }
          const turn = i % 2 ? 9 : -9;
          tl.fromTo(layers[i], { y: above, rotation: turn }, { y: 0, rotation: 0, duration: 0.45, ease: 'power2.in' }, land - 0.45);
          if (step.layer === 'layer-cheese') tl.fromTo(layers[i], { scaleY: 0.45 }, { scaleY: 1, duration: 0.25, ease: 'power2.out' }, land);
          // The whole stack gives a little under the new layer, then recovers.
          tl.to(pick('[data-squash]'), { scaleY: 0.955, scaleX: 1.012, duration: 0.05, ease: 'power1.out' }, land);
          tl.to(pick('[data-squash]'), { scaleY: 1, scaleX: 1, duration: 0.1, ease: 'power2.out' }, land + 0.05);
        });
        tl.set({}, {}, LENGTH);
      });
    });
    return () => {
      cancelled = true;
      preload.disconnect();
      cleanup();
    };
  }, []);

  const goTo = (i: number) => {
    const root = scene.current!;
    const top = root.getBoundingClientRect().top + window.scrollY;
    scrollToY(top + (i / LENGTH) * (root.offsetHeight - root.firstElementChild!.clientHeight) + 1);
  };

  return (
    <section id="layers" tabIndex={-1} aria-labelledby="layers-title" className="relative outline-none">
      <h2 id="layers-title" className="shell pt-4 pb-2 text-center text-5xl text-red md:text-7xl">طبقة فوق طبقة</h2>

      <div ref={scene} className="layers-scene relative h-[540svh]">
        <div className="sticky top-0 h-svh overflow-clip">
          {STEPS.map((step, i) => (
            <div key={step.heading} data-panel className={`absolute inset-0 ${step.bg} ${step.text}`} style={i ? { clipPath: 'inset(100% 0 0 0)' } : undefined}>
              {step.floats.map((x, k) => (
                <div key={k} data-float={x.drift} className={`absolute ${x.size} ${parseInt(String(x.at.top)) > 50 ? 'max-md:hidden' : ''}`} style={x.at}>
                  <img src={x.src} alt="" width={300} height={300} loading="lazy" className="bob h-auto w-full" style={{ animationDelay: `${k * -1.3}s` }} />
                </div>
              ))}
              <StepText step={step} index={i} onFocus={() => active !== 5 && goTo(5)} />
            </div>
          ))}

          <div className="pointer-events-none absolute inset-x-0 top-14 grid h-[calc(55svh-3.500rem)] place-items-center md:top-16 md:h-[calc(100svh-4rem)]">
            <div data-stack className="relative aspect-[1.6] w-[min(104vw,58svh)] md:w-[min(48vw,92svh)]">
              <BellArcs play={active === 5} width={2} className={`absolute top-1/2 left-1/2 w-[118%] -translate-1/2 text-red ${active === 5 ? '' : 'invisible'}`} style={{ '--arc-rest': 0.35, '--arc-time': '1.4s' } as CSSProperties} />
              <div data-squash className="absolute inset-0 origin-bottom">
                <div data-stream className="absolute bottom-[53%] left-1/2 h-svh w-[7%] -translate-x-1/2" style={{ clipPath: 'inset(0 0 100% 0)' }}>
                  <svg viewBox="0 0 60 600" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
                    <path d="M12 0H48C44 120 50 240 44 360C41 450 46 540 60 600H0C14 540 18 450 15 360C10 240 16 120 12 0Z" fill="#F9B56C" />
                    <path d="M37 0C34 130 39 250 35 380C33 460 35 520 39 580" stroke="#FFE9CE" strokeWidth="5" fill="none" strokeLinecap="round" />
                  </svg>
                </div>
                {STEPS.map((step, i) => (
                  <div key={step.layer} data-layer className="absolute inset-x-0 h-full origin-[50%_45%]" style={{ top: `${(390 - step.rise) / 10}%`, ...(i && { transform: 'translateY(-110svh)' }) }}>
                    <Picture name={step.layer} alt="" className="h-full w-full" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <ol aria-label="خطوات البرغر" className={`absolute end-0 top-[76svh] z-10 -translate-y-1/2 md:end-4 md:top-1/2 ${STEPS[active].text}`}>
            {STEPS.map((step, i) => (
              <li key={step.heading}>
                <button type="button" onClick={() => goTo(i)} aria-label={`الخطوة ${i + 1}: ${step.heading}`} aria-current={i === active ? 'step' : undefined} className="relative grid size-11 place-items-center rounded-full">
                  <BellArcs play={i === active} width={9} className={`absolute inset-0 ${STEPS[active].accent} ${i === active ? '' : 'invisible'}`} style={{ '--arc-rest': 0.7 } as CSSProperties} />
                  <span className={`size-2.5 rounded-full bg-current transition-transform ${i === active ? 'scale-125' : 'opacity-60'}`} />
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Shown with reduced motion, and whenever scripts are not running. */}
      <div className="layers-list shell py-10">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <Picture name="hero-burger" alt="البرغر بعد ما اكتملت كل طبقاته" className="mx-auto h-auto w-full max-w-lg" />
          <ol className="space-y-3">
            {STEPS.map((step, i) => (
              <li key={step.heading} className={`flex items-center gap-5 rounded-2xl px-5 py-4 ${step.bg} ${step.text} ${step.bg === 'bg-cream' ? 'ring-1 ring-gold/50' : ''}`}>
                <span className="font-display text-4xl leading-tight" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3 className="text-2xl">{step.heading}</h3>
                  <p>{step.line}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <p className="text-center"><MenuButton /></p>
      </div>
    </section>
  );
}
