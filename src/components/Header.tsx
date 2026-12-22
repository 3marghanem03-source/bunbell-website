import { useEffect, useState } from 'react';
import { navLinks, site } from '../data/site';
import { cartCount } from '../lib/cart';
import { useCart } from './CartContext';
import { Dialog } from './Dialog';
import { BellArcs, Icon, Logo, Phone } from './ui';

export function Header() {
  const { cart, adds, setCartOpen } = useCart();
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const count = cartCount(cart.lines);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 text-cream transition-colors duration-300 ${solid ? 'bg-red shadow-lg shadow-ink/20' : ''}`}>
      <div className={`shell flex items-center justify-between gap-4 ${solid ? 'h-16' : 'h-16 lg:h-24'}`}>
        <a href="#top" className="flex rounded-lg"><Logo /><span className="sr-only"> لأول الصفحة</span></a>

        <nav aria-label="أقسام الصفحة" className="hidden lg:block">
          <ul className="flex gap-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="flex min-h-11 items-center rounded-full px-4 font-medium underline-offset-8 hover:underline">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={count ? `افتح السلة، فيها ${count}` : 'افتح السلة، فاضية'}
            className="relative grid size-12 place-items-center rounded-full hover:bg-cream/15"
          >
            {adds > 0 && <BellArcs key={adds} play width={6} className="absolute -inset-5 text-orange" />}
            <Icon name="cart" className="size-7" />
            {count > 0 && (
              <span className="absolute end-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-orange px-1 text-xs font-bold text-ink" aria-hidden="true">{count}</span>
            )}
          </button>
          <a href="#menu" className="btn hidden bg-white text-ink hover:bg-peach lg:inline-flex">اطلب الآن</a>
          <button type="button" onClick={() => setMenuOpen(true)} aria-label="افتح القائمة" aria-haspopup="dialog" className="grid size-12 place-items-center rounded-full hover:bg-cream/15 lg:hidden">
            <Icon name="menu" className="size-7" />
          </button>
        </div>
      </div>

      <Dialog open={menuOpen} onClose={() => setMenuOpen(false)} label="القائمة" motion="sheet" className="h-dvh w-full bg-red text-cream">
        <div className="shell flex min-h-full flex-col pb-10">
          <div className="flex h-16 items-center justify-between">
            <Logo />
            <button type="button" onClick={() => setMenuOpen(false)} aria-label="سكّر القائمة" className="grid size-12 place-items-center rounded-full hover:bg-cream/15">
              <Icon name="close" className="size-7" />
            </button>
          </div>
          <ul className="my-auto py-8">
            {navLinks.map((l) => (
              <li key={l.href} className="border-b border-cream/20">
                <a href={l.href} onClick={() => setMenuOpen(false)} className="flex items-center justify-between py-4 font-display text-4xl leading-tight">
                  {l.label}
                  <Icon name="forward" className="size-7 text-peach" />
                </a>
              </li>
            ))}
          </ul>
          <a href="#menu" onClick={() => setMenuOpen(false)} className="btn w-full bg-white text-lg text-ink">اطلب الآن</a>
          <a href={`tel:${site.phones[0]}`} className="btn mt-2 w-full gap-3"><Icon name="phone" /><Phone number={site.phones[0]} /></a>
        </div>
      </Dialog>
    </header>
  );
}
