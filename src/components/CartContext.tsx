import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { MenuItem } from '../data/menu';
import { addLine, emptyCart, parseCart, setQty, type Cart, type LineConfig } from '../lib/cart';

const STORAGE_KEY = 'bunbell-cart';

type CartApi = {
  cart: Cart;
  /** Goes up by one on every add; drives the bell pulse. */
  adds: number;
  announcement: string;
  add: (config: LineConfig, name: string) => void;
  setQty: (key: string, qty: number) => void;
  update: (patch: Partial<Pick<Cart, 'notes' | 'fulfilment'>>) => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  /** Item being configured in the sheet, with the size already picked on its card. */
  sheet: { item: MenuItem; option?: string } | null;
  setSheet: (sheet: CartApi['sheet']) => void;
};

const Context = createContext<CartApi | null>(null);
export const useCart = () => useContext(Context)!;

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>(emptyCart);
  const [adds, setAdds] = useState(0);
  const [announcement, setAnnouncement] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [sheet, setSheet] = useState<CartApi['sheet']>(null);
  const loaded = useRef(false);

  // Storage is read after mount, because the built HTML always shows an empty cart.
  useEffect(() => {
    const read = () => {
      try {
        setCart(parseCart(localStorage.getItem(STORAGE_KEY)));
      } catch {
        /* storage blocked: the cart still works for this visit */
      }
    };
    read();
    const onStorage = (e: StorageEvent) => e.key === STORAGE_KEY && read();
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);
  useEffect(() => {
    if (!loaded.current) {
      loaded.current = true;
      return;
    }
    if (cart === emptyCart) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      /* storage blocked */
    }
  }, [cart]);

  const api = useMemo<CartApi>(
    () => ({
      cart, adds, announcement, cartOpen, setCartOpen, sheet, setSheet,
      add: (config, name) => {
        setCart((c) => ({ ...c, lines: addLine(c.lines, config) }));
        setAdds((n) => n + 1);
        setAnnouncement(`انضاف للسلة: ${name}`);
      },
      setQty: (key, qty) => setCart((c) => ({ ...c, lines: setQty(c.lines, key, qty) })),
      update: (patch) => setCart((c) => ({ ...c, ...patch })),
    }),
    [cart, adds, announcement, cartOpen, sheet],
  );

  return (
    <Context value={api}>
      {children}
      <p className="sr-only" role="status" key={adds}>{announcement}</p>
    </Context>
  );
}
