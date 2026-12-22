import { useEffect, useRef, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';

type Props = {
  open: boolean;
  onClose: () => void;
  label: string;
  /** Keyframe names from index.css */
  motion: 'drawer' | 'sheet';
  className?: string;
  children: ReactNode;
};

const FOCUSABLE = 'a[href], button:not(:disabled), input:not(:disabled), textarea, [tabindex="0"]';

/** Modal built on <dialog>: the page behind is inert, Escape closes, Tab stays inside, focus returns on close. */
export function Dialog({ open, onClose, label, motion, className = '', children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current!;
    if (open) {
      delete el.dataset.closing;
      if (!el.open) el.showModal();
      return;
    }
    if (!el.open) return;
    el.dataset.closing = '';
    const timer = setTimeout(() => {
      delete el.dataset.closing;
      el.close();
    }, 190);
    return () => clearTimeout(timer);
  }, [open]);

  const trapTab = (e: KeyboardEvent) => {
    if (e.key !== 'Tab') return;
    const items = [...ref.current!.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((x) => x.offsetParent !== null);
    const edge = e.shiftKey ? items[0] : items.at(-1);
    if (document.activeElement === edge || !ref.current!.contains(document.activeElement)) {
      e.preventDefault();
      (e.shiftKey ? items.at(-1) : items[0])?.focus();
    }
  };

  return (
    <dialog
      ref={ref}
      aria-label={label}
      data-lenis-prevent
      className={`max-h-none max-w-none overscroll-contain ${className}`}
      style={{ '--enter': `${motion}-in`, '--leave': `${motion}-out` } as CSSProperties}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      // The browser may force-close a dialog on a repeated Escape; keep React in step.
      onClose={() => open && onClose()}
      onKeyDown={trapTab}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {children}
    </dialog>
  );
}
