import { describe, expect, it } from 'vitest';
import { categories, menu } from '../data/menu';
import { addLine, cartCount, cartTotal, parseCart, setQty, unitPrice, type CartLine, type LineConfig } from './cart';
import { orderMessage, orderUrl } from './whatsapp';

const cfg = (itemId: string, extra: Partial<LineConfig> = {}): LineConfig => ({ itemId, choices: {}, meal: false, text: '', ...extra });
const cartOf = (...items: [LineConfig, number][]) => items.reduce<CartLine[]>((lines, [c, q]) => addLine(lines, c, q), []);

describe('cart totals', () => {
  it('uses the price of the chosen size', () => {
    expect(unitPrice(cfg('bun-smokey', { option: 'Single' }))).toBe(4);
    expect(unitPrice(cfg('bun-smokey', { option: 'Double' }))).toBe(4.75);
    expect(unitPrice(cfg('bun-smokey', { option: 'Triple' }))).toBe(5.25);
  });
  it('adds the meal upgrade per unit', () => {
    expect(cartTotal(cartOf([cfg('classic-toast', { option: 'Double', meal: true }), 2]))).toBe(9.5);
  });
  it('ignores a meal upgrade on items that do not offer it', () => {
    expect(unitPrice(cfg('french-fries', { meal: true }))).toBe(1);
  });
  it('charges regular and upgraded boxes, never the dine-in offer price', () => {
    expect(unitPrice(cfg('sharing-box-4', { option: 'Regular' }))).toBe(15);
    expect(unitPrice(cfg('sharing-box-4', { option: 'Add Zinger Box' }))).toBe(17);
    expect(unitPrice(cfg('sharing-box-6', { option: 'Regular' }))).toBe(22);
    expect(unitPrice(cfg('sharing-box-6', { option: 'Add Zinger Box + 9 Nuggets' }))).toBe(24);
  });
  it('sums a mixed cart', () => {
    const lines = cartOf(
      [cfg('bun-gravy-mushroom', { option: 'Triple', meal: true }), 1], // 6.50
      [cfg('chicken-nuggets', { option: '9 Nuggets' }), 2], // 6.00
      [cfg('sharing-box-4', { option: 'Add Zinger Box' }), 1], // 17.00
      [cfg('ranch-chicken-wrap', { choices: { 'Spicy or Classic': 'Spicy' } }), 3], // 8.25
    );
    expect(cartTotal(lines)).toBe(37.75);
    expect(cartCount(lines)).toBe(7);
  });
  it('merges identical lines, separates different ones, and removes at zero', () => {
    let lines = cartOf([cfg('bun-smokey', { option: 'Single' }), 1], [cfg('bun-smokey', { option: 'Single' }), 1], [cfg('bun-smokey', { option: 'Double' }), 1]);
    expect(lines.map((l) => l.qty)).toEqual([2, 1]);
    lines = setQty(lines, lines[0].key, 0);
    expect(lines).toHaveLength(1);
  });
});

describe('saved cart', () => {
  it('survives a round trip and drops anything no longer valid', () => {
    const good = cartOf([cfg('boneless', { option: '6 Pieces', choices: { Sauce: 'Ranch' } }), 2]);
    const raw = JSON.stringify({ lines: [...good, { itemId: 'gone', qty: 1 }, { itemId: 'boneless', option: '6 Pieces', qty: 1 }, { itemId: 'bun-smokey', option: 'Huge', qty: 1 }], notes: 'n', fulfilment: 'delivery' });
    expect(parseCart(raw)).toEqual({ lines: good, notes: 'n', fulfilment: 'delivery' });
  });
  it('handles broken storage', () => {
    for (const raw of [null, '{', 'null', '[]', '{"lines":5}']) expect(parseCart(raw).lines).toEqual([]);
  });
});

describe('WhatsApp message', () => {
  const cart = {
    lines: cartOf([cfg('bun-smokey', { option: 'Double', meal: true }), 2], [cfg('sharing-box-4', { option: 'Regular', text: '4 Bun Smokey' }), 1]),
    notes: 'بدون بصل',
    fulfilment: 'pickup' as const,
  };
  it('lists each item on its own English line', () => {
    const lines = orderMessage(cart).split('\n');
    expect(lines).toContain('2 x Bun Smokey | Double | Add French Fries & a Soft Drink | 12.00 JOD');
    expect(lines).toContain('1 x Sharing Box (4 Sandwiches) | Regular | 15.00 JOD');
    expect(lines).toContain('4 Bun Smokey');
    expect(lines).toContain('بدون بصل');
    expect(lines.at(-1)).toBe('27.00 JOD');
    expect(lines.filter((l) => / x .*[\u0600-\u06FF]/.test(l))).toEqual([]);
  });
  it('is fully URL-encoded', () => {
    const url = orderUrl(cart);
    expect(url.startsWith('https://wa.me/962780730405?text=')).toBe(true);
    expect(url.split('?text=')[1]).not.toMatch(/[&+\s#]/);
    expect(new URL(url).searchParams.get('text')).toBe(orderMessage(cart));
  });
});

describe('menu data', () => {
  it('is consistent', () => {
    expect(new Set(menu.map((i) => i.id)).size).toBe(menu.length);
    expect(menu).toHaveLength(30);
    for (const i of menu) {
      expect(categories).toContain(i.category);
      if (i.options) expect(i.price).toBe(Math.min(...i.options.map((o) => o.price)));
    }
    for (const c of categories) expect(menu.some((i) => i.category === c)).toBe(true);
  });
});
