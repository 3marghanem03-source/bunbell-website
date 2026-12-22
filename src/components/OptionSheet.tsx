import { useRef, useState, type FormEvent } from 'react';
import { MEAL_UPGRADE, type MenuItem } from '../data/menu';
import { formatPrice, unitPrice, type LineConfig } from '../lib/cart';
import { useCart } from './CartContext';
import { Dialog } from './Dialog';
import { OptionPicker } from './OptionPicker';
import { En, Icon } from './ui';

function SheetForm({ item, option, onDone }: { item: MenuItem; option?: string; onDone: () => void }) {
  const { add } = useCart();
  const [config, setConfig] = useState<LineConfig>({ itemId: item.id, option: option ?? item.options?.[0].name, choices: {}, meal: false, text: '' });
  const [tried, setTried] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const set = (patch: Partial<LineConfig>) => setConfig((c) => ({ ...c, ...patch }));
  const missing = (item.choices ?? []).filter((c) => !config.choices[c.label]);
  const textMissing = Boolean(item.textChoice && !config.text.trim());

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (missing.length || textMissing) {
      setTried(true);
      const target = missing.length ? `input[name="sheet-${missing[0].label}"]` : 'textarea';
      form.current!.querySelector<HTMLElement>(target)?.focus();
      return;
    }
    add(config, item.name);
    onDone();
  };

  return (
    <form ref={form} onSubmit={submit} noValidate className="flex max-h-[85dvh] flex-col">
      <div className="flex items-start justify-between gap-4 p-5 pb-3">
        <div>
          <h2 className="font-menu text-3xl leading-snug uppercase"><En>{item.name}</En></h2>
          {item.description && <p className="text-start text-sm text-ink/75"><En>{item.description}</En></p>}
        </div>
        <button type="button" onClick={onDone} aria-label="سكّر" className="grid size-11 shrink-0 place-items-center rounded-full bg-cream hover:bg-peach"><Icon name="close" /></button>
      </div>

      <div className="space-y-5 overflow-y-auto overscroll-contain px-5 py-2">
        {item.options && (
          <fieldset>
            <legend className="mb-2 font-bold">{item.textChoice ? 'البوكس' : 'الحجم'}</legend>
            <OptionPicker name="sheet-size" label="الحجم" values={item.options.map((o) => o.name)} value={config.option} onChange={(v) => set({ option: v })} detail={(v) => formatPrice(item.options!.find((o) => o.name === v)!.price)} />
          </fieldset>
        )}
        {item.choices?.map((choice) => {
          const invalid = tried && !config.choices[choice.label];
          return (
            <fieldset key={choice.label}>
              <legend className="mb-2 flex w-full flex-wrap items-center gap-x-3 font-bold">
                <En>{choice.label}</En>
                <span className={`text-sm font-medium ${invalid ? 'text-red' : 'text-ink/75'}`} role={invalid ? 'alert' : undefined}>{invalid ? 'اختار وحدة عشان نكمّل' : 'اختيار مطلوب'}</span>
              </legend>
              <OptionPicker name={`sheet-${choice.label}`} label={choice.label} values={choice.values} value={config.choices[choice.label]} invalid={invalid} onChange={(v) => set({ choices: { ...config.choices, [choice.label]: v } })} />
            </fieldset>
          );
        })}
        {item.textChoice && (
          <label className="block font-bold">
            {item.textChoice}
            <textarea value={config.text} onChange={(e) => set({ text: e.target.value })} rows={3} maxLength={400} dir="auto" aria-invalid={tried && textMissing} className="mt-2 block w-full rounded-2xl border border-ink/45 bg-white p-3 font-normal" placeholder="اكتب أسماء الساندويشات من المنيو" />
            {tried && textMissing && <span role="alert" className="mt-1 block text-sm font-medium text-red">اكتبلنا اختيارك عشان نجهّز البوكس</span>}
          </label>
        )}
        {item.mealUpgrade && (
          <label className="flex min-h-14 items-center gap-3 rounded-2xl bg-peach px-4 py-2 font-bold">
            <input type="checkbox" checked={config.meal} onChange={(e) => set({ meal: e.target.checked })} className="size-6 shrink-0 accent-red" />
            <En className="grow text-end leading-snug">{MEAL_UPGRADE.name} +{formatPrice(MEAL_UPGRADE.price)}</En>
          </label>
        )}
      </div>

      <div className="p-5 pb-[max(1.250rem,env(safe-area-inset-bottom))]">
        <button type="submit" className="btn min-h-14 w-full justify-between bg-red text-lg text-white hover:bg-red-deep">
          <span>أضف للسلة</span>
          <En>{formatPrice(unitPrice(config))}</En>
        </button>
      </div>
    </form>
  );
}

export function OptionSheet() {
  const { sheet, setSheet } = useCart();
  // The last item stays rendered while the sheet slides away.
  const last = useRef(sheet);
  const opened = useRef(0);
  if (sheet && sheet !== last.current) {
    last.current = sheet;
    opened.current += 1;
  }
  const shown = last.current;
  return (
    <Dialog open={Boolean(sheet)} onClose={() => setSheet(null)} label={shown ? `اختيارات ${shown.item.name}` : 'اختيارات'} motion="sheet" className="mx-auto mt-auto mb-0 w-full rounded-t-3xl bg-white text-ink sm:my-auto sm:max-w-lg sm:rounded-3xl">
      {shown && <SheetForm key={opened.current} {...shown} onDone={() => setSheet(null)} />}
    </Dialog>
  );
}
