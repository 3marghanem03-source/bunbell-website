import { itemById, MEAL_UPGRADE, type MenuItem } from '../data/menu';

export type LineConfig = {
  itemId: string;
  option?: string;
  choices: Record<string, string>;
  meal: boolean;
  text: string;
};
export type CartLine = LineConfig & { key: string; qty: number };
export type Fulfilment = 'pickup' | 'delivery';
export type Cart = { lines: CartLine[]; notes: string; fulfilment: Fulfilment };

export const emptyCart: Cart = { lines: [], notes: '', fulfilment: 'pickup' };
export const MAX_QTY = 50;

export const lineKey = (c: LineConfig) =>
  JSON.stringify([c.itemId, c.option ?? '', Object.entries(c.choices).sort(), c.meal, c.text.trim()]);

export const optionPrice = (item: MenuItem, option?: string) =>
  item.options?.find((o) => o.name === option)?.price ?? item.price;

// Money is added up in whole hundredths of a dinar, so 2.25 + 1.25 never drifts.
const cents = (jod: number) => Math.round(jod * 100);

export function unitPrice(c: LineConfig): number {
  const item = itemById.get(c.itemId);
  if (!item) return 0;
  return (cents(optionPrice(item, c.option)) + (item.mealUpgrade && c.meal ? cents(MEAL_UPGRADE.price) : 0)) / 100;
}
export const lineTotal = (l: CartLine) => (cents(unitPrice(l)) * l.qty) / 100;
export const cartTotal = (lines: CartLine[]) => lines.reduce((sum, l) => sum + cents(lineTotal(l)), 0) / 100;
export const cartCount = (lines: CartLine[]) => lines.reduce((sum, l) => sum + l.qty, 0);

export function addLine(lines: CartLine[], config: LineConfig, qty = 1): CartLine[] {
  const key = lineKey(config);
  if (lines.some((l) => l.key === key)) return setQty(lines, key, lines.find((l) => l.key === key)!.qty + qty);
  return [...lines, { ...config, text: config.text.trim(), key, qty }];
}
export const setQty = (lines: CartLine[], key: string, qty: number) =>
  qty < 1 ? lines.filter((l) => l.key !== key) : lines.map((l) => (l.key === key ? { ...l, qty: Math.min(qty, MAX_QTY) } : l));

/** Saved carts are checked against today's menu, so removed items, sizes or choices never reach an order. */
export function parseCart(raw: string | null): Cart {
  if (!raw) return emptyCart;
  try {
    const data = JSON.parse(raw);
    const lines: CartLine[] = [];
    for (const l of Array.isArray(data?.lines) ? data.lines : []) {
      const item = itemById.get(l?.itemId);
      if (!item || !Number.isInteger(l.qty) || l.qty < 1) continue;
      if (item.options ? !item.options.some((o) => o.name === l.option) : l.option) continue;
      const wanted = item.choices ?? [];
      if (!wanted.every((c) => c.values.includes(l.choices?.[c.label]))) continue;
      const config: LineConfig = {
        itemId: item.id,
        option: l.option,
        choices: Object.fromEntries(wanted.map((c) => [c.label, l.choices[c.label]])),
        meal: Boolean(item.mealUpgrade && l.meal),
        text: typeof l.text === 'string' ? l.text : '',
      };
      lines.push({ ...config, key: lineKey(config), qty: Math.min(l.qty, MAX_QTY) });
    }
    return {
      lines,
      notes: typeof data?.notes === 'string' ? data.notes : '',
      fulfilment: data?.fulfilment === 'delivery' ? 'delivery' : 'pickup',
    };
  } catch {
    return emptyCart;
  }
}

export const formatPrice = (jod: number) => `${jod.toFixed(2)} JOD`;

/** English details of a line: size, choices, meal upgrade. */
export function lineDetails(l: LineConfig): string[] {
  const details = [...(l.option ? [l.option] : []), ...Object.values(l.choices)];
  if (l.meal) details.push(MEAL_UPGRADE.name);
  return details;
}
