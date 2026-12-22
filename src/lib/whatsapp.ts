import { itemById } from '../data/menu';
import { site } from '../data/site';
import { cartTotal, formatPrice, lineDetails, lineTotal, type Cart } from './cart';

/** Arabic labels and English items are kept on separate lines so the two directions never mix. */
export function orderMessage(cart: Cart): string {
  const out = ['مرحبا، بدي أطلب من عندكم:', ''];
  for (const line of cart.lines) {
    const details = lineDetails(line);
    const name = itemById.get(line.itemId)!.name;
    out.push(`${line.qty} x ${name}${details.length ? ` | ${details.join(' | ')}` : ''} | ${formatPrice(lineTotal(line))}`);
    if (line.text) out.push('الساندويشات:', line.text);
  }
  out.push('', `طريقة الاستلام: ${cart.fulfilment === 'delivery' ? 'توصيل' : 'استلام من المطعم'}`);
  if (cart.notes.trim()) out.push('', 'ملاحظات:', cart.notes.trim());
  out.push('', 'المجموع:', formatPrice(cartTotal(cart.lines)));
  return out.join('\n');
}

export const orderUrl = (cart: Cart) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(orderMessage(cart))}`;
