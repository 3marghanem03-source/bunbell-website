import { itemById } from '../data/menu';
import { weekendOffer } from '../data/offers';
import { formatPrice } from '../lib/cart';
import { offerStatus } from '../lib/time';
import { useNow } from '../lib/useNow';
import { useCart } from './CartContext';
import { Brush, CornerStripes, En, Picture } from './ui';

const BOXES = ['sharing-box-4', 'sharing-box-6'].map((id) => itemById.get(id)!);

export function SharingBox() {
  const { setSheet } = useCart();
  const now = useNow();
  const status = now ? offerStatus(now) : 'ended';
  const offerOn = status !== 'ended';

  return (
    <section id="sharing" tabIndex={-1} aria-labelledby="sharing-title" className="shell pb-20 outline-none">
      <div data-rise className="relative isolate overflow-hidden rounded-[2rem] bg-red p-4 text-cream md:rounded-[2.750rem] md:p-6 lg:grid lg:grid-cols-[2fr_3fr] lg:gap-8">
        <CornerStripes className="top-0 left-0 -z-10 w-40 md:w-56" />
        <div className="grid place-items-center rounded-3xl bg-peach p-4 md:rounded-[2rem]">
          <Picture name="box" alt="بوكس المشاركة: ساندويشات وبطاطا وناغتس" className="h-auto w-full max-w-md lg:max-w-none" />
        </div>

        <div className="pt-7 lg:py-4">
          <h2 id="sharing-title"><Brush className="text-5xl leading-tight text-ink md:text-6xl">بوكس المشاركة</Brush></h2>
          {offerOn && (
            <div className="mt-5">
              <p className="flex flex-wrap items-center gap-3 text-xl font-bold">
                {weekendOffer.title}
                <span className={`rounded-full px-4 py-1 text-base ${status === 'active' ? 'bg-orange text-ink' : 'border border-peach text-peach'}`}>{status === 'active' ? 'العرض شغّال اليوم' : 'العرض جاي'}</span>
              </p>
              <p className="mt-1">{weekendOffer.condition}</p>
            </div>
          )}

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {BOXES.map((box) => {
              const offer = offerOn && weekendOffer.offers.find((o) => o.itemId === box.id);
              const [regular, upgrade] = box.options!;
              return (
                <article key={box.id} className="flex flex-col rounded-3xl bg-cream p-5 text-ink">
                  <h3 className="font-menu text-2xl leading-snug uppercase"><En>{box.name}</En></h3>
                  <p className="mt-1 text-start"><En>{box.description}</En></p>
                  <p className="mt-3 font-menu text-3xl leading-snug text-red"><En>{formatPrice(regular.price)}</En></p>
                  <p className="mb-4 text-sm font-medium"><En>{upgrade.name} = {formatPrice(upgrade.price)}</En></p>
                  {offer && (
                    <div className="mb-4 rounded-2xl bg-peach p-4">
                      <p className="font-display text-3xl leading-tight text-red-deep">{offer.price} دينار</p>
                      <p className="mt-1 text-sm font-medium">{offer.contents}</p>
                    </div>
                  )}
                  <button type="button" aria-haspopup="dialog" onClick={() => setSheet({ item: box, option: regular.name })} className="btn mt-auto w-full bg-red text-white hover:bg-red-deep">
                    أضف +<span className="sr-only"> <En>{box.name}</En></span>
                  </button>
                </article>
              );
            })}
          </div>
          {offerOn && <p className="mt-4 text-sm">الطلب من الموقع بالسعر العادي. سعر العرض داخل المطعم.</p>}
        </div>
      </div>
    </section>
  );
}
