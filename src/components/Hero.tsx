import { useEffect, useRef, type CSSProperties } from 'react';
import { site } from '../data/site';
import { prefersReducedMotion } from '../lib/scroll';
import { BellArcs, En, Icon, Picture } from './ui';

function Callout({ children, className, flip }: { children: string; className: string; flip?: boolean }) {
  return (
    <p className={`absolute flex items-center gap-2 text-sm font-medium md:text-lg ${flip ? 'flex-row-reverse' : ''} ${className}`}>
      <span className="w-min text-center leading-snug sm:w-auto sm:whitespace-nowrap">{children}</span>
      <span className={`hero-line h-px grow bg-cream ${flip ? 'origin-left' : 'origin-right'}`} />
      <span className="hero-dot grid size-5 shrink-0 place-items-center rounded-full border-2 border-white bg-ink/25 md:size-6">
        <span className="size-2 rounded-full bg-white" />
      </span>
    </p>
  );
}

export function Hero() {
  const burger = useRef<HTMLDivElement>(null);

  // The burger leans a little towards the pointer, on desktop only.
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine) and (min-width: 64rem)').matches || prefersReducedMotion()) return;
    const onMove = (e: PointerEvent) => {
      if (!burger.current || window.scrollY > window.innerHeight) return;
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      burger.current.style.transform = `translate(${x * 26}px, ${y * 16}px) rotate(${x * 1.6}deg)`;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <section id="top" tabIndex={-1} className="relative overflow-clip outline-none">
      <div className="relative overflow-clip bg-[radial-gradient(circle_at_50%_42%,#c92207_0%,var(--color-red)_38%,var(--color-red-deep)_100%)] pt-20 pb-20 text-cream md:pb-24 lg:pt-[4.500rem]">
        <div className="shell relative">
          <h1 className="flex justify-between text-[33vw] leading-[1.25] text-white sm:text-[29vw] xl:text-[23.500rem]">
            <span className="hero-word" style={{ '--from': '60vw' } as CSSProperties}>رنّ</span>{' '}
            <span className="hero-word" style={{ '--from': '-60vw' } as CSSProperties}>وذوق</span>
          </h1>

          <div className="relative -start-[2vw] mx-auto -mt-[20vw] w-[70vw] sm:-start-[6vw] sm:-mt-[21.500vw] sm:w-[52vw] xl:-start-20 xl:-mt-[17.500rem] xl:w-[42rem]">
            <BellArcs play width={1.6} style={{ '--arc-rest': 0.22, '--arc-time': '1.2s' } as CSSProperties} className="absolute top-1/2 left-1/2 w-[135%] -translate-1/2 text-orange" />
            <div ref={burger} className="relative transition-transform duration-500 ease-out">
              <Picture name="hero-burger" eager alt="برغر بجبنة سايحة وخضرة وصوص بين خبزتين" className="hero-burger h-auto w-full" />
            </div>
            <Callout className="start-[-14%] top-[45%] w-[33%] sm:start-[-24%] sm:top-[52%] sm:w-[40%]">خضرة طازة</Callout>
            <Callout flip className="end-[-17%] top-[69%] w-[39%] sm:end-[-36%] sm:top-[76%] sm:w-[57%]">خبز طري</Callout>
          </div>
        </div>

        <svg viewBox="0 0 760 100" preserveAspectRatio="none" className="absolute bottom-[-1px] left-1/2 h-16 w-[max(100%,26rem)] max-w-[58rem] -translate-x-1/2 text-cream md:h-24" aria-hidden="true">
          <path fill="currentColor" d="M0 100C110 100 130 0 250 0H510C630 0 650 100 760 100Z" />
        </svg>
      </div>

      <div className="shell relative z-10 -mt-10 pb-14 md:-mt-16 lg:pb-20">
        <div className="mx-auto max-w-md text-center">
          <a href="#menu" className="btn min-h-14 bg-ink px-10 text-lg text-cream hover:bg-red">اطلب الآن</a>
          <p className="mx-auto mt-5 max-w-sm text-xl leading-relaxed font-bold text-balance md:text-2xl md:leading-relaxed">برغر على أصوله، من خلف الجامعة الأردنية لعندك.</p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:mt-0">
          <a href="#menu" className="group rounded-3xl bg-white p-3 shadow-card lg:absolute lg:start-10 lg:-top-10 lg:w-60">
            <span className="block overflow-hidden rounded-2xl bg-peach px-4 pt-3">
              <Picture name="box" alt="" className="mx-auto h-24 w-full transition-transform duration-300 group-hover:scale-105 lg:h-28" />
            </span>
            <span className="flex min-h-11 items-center justify-center gap-2 pt-2 font-bold underline decoration-gold decoration-2 underline-offset-8 lg:text-lg">
              ابدأ طلبك <Icon name="forward" />
            </span>
          </a>
          <a href={site.instagram.url} target="_blank" rel="noopener" className="flex flex-col items-center justify-center gap-1 rounded-3xl bg-ink p-4 text-center text-cream shadow-card transition-colors hover:bg-red-deep lg:absolute lg:end-10 lg:-top-6 lg:w-60 lg:py-7">
            <Icon name="instagram" className="size-7 text-orange" />
            <En className="font-menu text-4xl leading-tight">{site.instagram.followers}</En>
            <span className="font-medium">متابع على إنستغرام</span>
          </a>
        </div>
      </div>
    </section>
  );
}
