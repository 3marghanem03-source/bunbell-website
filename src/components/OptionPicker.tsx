import { En } from './ui';

type Props = { name: string; label: string; values: string[]; value?: string; onChange: (value: string) => void; detail?: (value: string) => string; invalid?: boolean };

/** Radio buttons drawn as pills, so arrow keys work without extra code. */
export function OptionPicker({ name, label, values, value, onChange, detail, invalid }: Props) {
  return (
    <div role="radiogroup" aria-label={label} aria-invalid={invalid || undefined} className="flex flex-wrap gap-1.5">
      {values.map((v) => (
        <label
          key={v}
          className="relative flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-cream px-4 text-sm font-bold transition-colors hover:bg-peach has-checked:bg-ink has-checked:text-cream has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-orange"
        >
          <input type="radio" name={name} value={v} checked={v === value} onChange={() => onChange(v)} className="absolute inset-0 cursor-pointer appearance-none rounded-full outline-none" />
          <En>{v}</En>
          {detail && <En className="font-normal opacity-85">{detail(v)}</En>}
        </label>
      ))}
    </div>
  );
}
