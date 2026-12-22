import { itemById } from '../data/menu';
import { cartTotal, formatPrice, lineDetails, lineTotal, MAX_QTY, type Fulfilment } from '../lib/cart';
import { orderUrl } from '../lib/whatsapp';
import { useCart } from './CartContext';
import { Dialog } from './Dialog';
import { En, Icon } from './ui';

const FULFILMENT: { value: Fulfilment; label: string }[] = [
  { value: 'pickup', label: 'استلام من المطعم' },
  { value: 'delivery', label: 'توصيل' },
];

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, setQty, update } = useCart();
  const close = () => setCartOpen(false);
  const round = 'grid size-11 place-items-center rounded-full text-xl font-bold hover:bg-peach disabled:opacity-40';

  return (
    <Dialog open={cartOpen} onClose={close} label="سلة الطلب" motion="drawer" className="ms-auto me-0 h-dvh w-full bg-cream text-ink sm:max-w-md">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between px-5 py-3">
          <h2 className="text-4xl">سلتك</h2>
          <button type="button" onClick={close} aria-label="سكّر السلة" className="grid size-12 place-items-center rounded-full bg-white hover:bg-peach"><Icon name="close" /></button>
        </div>

        {cart.lines.length === 0 ? (
          <div className="grid grow place-content-center justify-items-center gap-4 p-8 text-center">
            <Icon name="cart" className="size-16 text-rust" />
            <p className="text-xl font-bold">السلة لسا فاضية</p>
            <a href="#menu" onClick={close} className="btn bg-red text-white hover:bg-red-deep">شوف المنيو</a>
          </div>
        ) : (
          <>
            <div className="grow space-y-5 overflow-y-auto overscroll-contain px-5 pb-5">
              <ul className="space-y-3">
                {cart.lines.map((line) => {
                  const { name } = itemById.get(line.itemId)!;
                  return (
                    <li key={line.key} className="rounded-2xl bg-white p-4 shadow-card">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-menu text-xl leading-snug uppercase"><En>{name}</En></h3>
                        <En className="shrink-0 font-menu text-xl leading-snug text-red">{formatPrice(lineTotal(line))}</En>
                      </div>
                      <ul className="text-sm text-ink/80">{lineDetails(line).map((d) => <li key={d}><En>{d}</En></li>)}</ul>
                      {line.text && <p dir="auto" className="mt-1 text-sm break-words whitespace-pre-line text-ink/80">{line.text}</p>}
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center rounded-full bg-cream" role="group" aria-label={`كمية ${name}`}>
                          <button type="button" onClick={() => setQty(line.key, line.qty + 1)} disabled={line.qty >= MAX_QTY} aria-label="زيد واحد" className={round}>+</button>
                          <span className="min-w-8 text-center font-bold" aria-live="polite">{line.qty}</span>
                          <button type="button" onClick={() => setQty(line.key, line.qty - 1)} disabled={line.qty <= 1} aria-label="نقّص واحد" className={round}>−</button>
                        </div>
                        <button type="button" onClick={() => setQty(line.key, 0)} aria-label={`احذف ${name}`} className="grid size-11 place-items-center rounded-full text-red hover:bg-peach"><Icon name="trash" /></button>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <fieldset>
                <legend className="mb-2 font-bold">كيف بدك تستلم؟</legend>
                <div className="grid grid-cols-2 gap-2">
                  {FULFILMENT.map((f) => (
                    <label key={f.value} className="relative flex min-h-12 items-center justify-center rounded-full bg-white px-3 text-center font-bold has-checked:bg-ink has-checked:text-cream has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-orange">
                      <input type="radio" name="fulfilment" value={f.value} checked={cart.fulfilment === f.value} onChange={() => update({ fulfilment: f.value })} className="absolute inset-0 cursor-pointer appearance-none rounded-full outline-none" />
                      {f.label}
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="block font-bold">
                ملاحظات
                <textarea value={cart.notes} onChange={(e) => update({ notes: e.target.value })} rows={3} maxLength={600} dir="auto" placeholder={cart.fulfilment === 'delivery' ? 'اكتب عنوانك وأي ملاحظة على الطلب' : 'أي ملاحظة على الطلب'} className="mt-2 block w-full rounded-2xl border border-ink/45 bg-white p-3 font-normal" />
              </label>
            </div>

            <div className="border-t border-gold/50 bg-white p-5 pb-[max(1.250rem,env(safe-area-inset-bottom))]">
              <p className="mb-3 flex items-baseline justify-between text-xl font-bold">المجموع <En className="font-menu text-3xl font-normal text-red">{formatPrice(cartTotal(cart.lines))}</En></p>
              <a href={orderUrl(cart)} target="_blank" rel="noopener" className="btn min-h-14 w-full bg-red text-lg text-white hover:bg-red-deep"><Icon name="chat" className="size-6" /> أرسل الطلب على واتساب</a>
            </div>
          </>
        )}
      </div>
    </Dialog>
  );
}
