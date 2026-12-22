import { useEffect } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CartProvider } from './components/CartContext';
import { ClosingBand, Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LayersScene } from './components/LayersScene';
import { Location } from './components/Location';
import { Menu } from './components/Menu';
import { OptionSheet } from './components/OptionSheet';
import { SharingBox } from './components/SharingBox';
import { prefersReducedMotion, scrollToId, setLenis, whenEngaged } from './lib/scroll';

declare global {
  interface Window {
    __ready?: boolean;
  }
}

/** Smooth wheel scrolling on desktop, eased anchor links everywhere, and panels that rise as they appear. */
function usePageMotion() {
  useEffect(() => {
    window.__ready = true;
    document.documentElement.classList.add('js');

    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link || e.defaultPrevented || e.metaKey || e.ctrlKey || e.button) return;
      const id = link.hash.slice(1);
      e.preventDefault();
      // Wait for a closing dialog to hand focus and scrolling back to the page.
      const wait = link.closest('dialog') ? 230 : 0;
      setTimeout(() => scrollToId(id) && history.pushState(null, '', `#${id}`), wait);
    };
    document.addEventListener('click', onClick);

    let cancelled = false;
    const cleanups: (() => void)[] = [];
    if (!prefersReducedMotion()) {
      whenEngaged().then(() => import('./lib/gsap')).then(async ({ gsap, ScrollTrigger }) => {
        if (cancelled) return;
        const ctx = gsap.context(() => {
          gsap.utils.toArray<HTMLElement>('[data-rise]').forEach((el) =>
            gsap.from(el, { y: 56, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 65%', scrub: true } }),
          );
        });
        cleanups.push(() => ctx.revert());
        document.fonts.ready.then(() => !cancelled && ScrollTrigger.refresh());

        if (!matchMedia('(hover: hover) and (pointer: fine) and (min-width: 64rem)').matches) return;
        const { default: Lenis } = await import('lenis');
        if (cancelled) return;
        const lenis = new Lenis();
        const tick = (time: number) => lenis.raf(time * 1000);
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        setLenis(lenis);
        cleanups.push(() => {
          gsap.ticker.remove(tick);
          setLenis(null);
          lenis.destroy();
        });
      });
    }
    return () => {
      cancelled = true;
      document.removeEventListener('click', onClick);
      cleanups.forEach((fn) => fn());
    };
  }, []);
}

export default function App() {
  usePageMotion();
  return (
    <CartProvider>
      <a href="#menu" className="btn fixed start-4 top-2 z-[60] -translate-y-24 bg-white text-ink focus:translate-y-0">روح على المنيو</a>
      <Header />
      <main>
        <Hero />
        <LayersScene />
        <Menu />
        <SharingBox />
        <Location />
        <ClosingBand />
      </main>
      <Footer />
      <OptionSheet />
      <CartDrawer />
    </CartProvider>
  );
}
