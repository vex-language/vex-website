'use client';
import { Info } from 'lucide-react';
import { type CSSProperties, useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';

const margin = 8;

/// A small info button whose tooltip shows [text] on hover, focus or tap, kept inside the viewport.
///
/// Put `data-tip-bound` on the surrounding card so a tooltip that must open upwards clears it.
export function InfoTip({ label, text }: { label: string; text: string }) {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const tip = useRef<HTMLSpanElement>(null);
  const pointer = useRef<string>('mouse');
  const pressing = useRef(false);
  const [open, setOpen] = useState(false);
  const [style, setStyle] = useState<CSSProperties>({ visibility: 'hidden' });

  const place = useCallback(() => {
    const b = button.current?.getBoundingClientRect();
    const t = tip.current;
    if (!b || !t) return;
    const vw = document.documentElement.clientWidth;
    const width = Math.min(288, vw - margin * 2);
    t.style.width = `${width}px`;
    const height = t.offsetHeight;
    const left = Math.min(Math.max(b.left + b.width / 2 - width / 2, margin), vw - width - margin);
    // Below the button by default. Only when the viewport has no room below does it go above, and then
    // above the whole card it belongs to, so it never covers the card's own content.
    const below = b.bottom + 8;
    const card = button.current?.closest('[data-tip-bound]')?.getBoundingClientRect() ?? b;
    const above = card.top - 8 - height;
    const top = below + height > window.innerHeight - margin && above > margin ? above : below;
    setStyle({ left, top, width });
  }, []);

  useLayoutEffect(() => {
    if (open) place();
  }, [open, place]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (!button.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place);
    };
  }, [open, place]);

  return (
    <>
      <button
        ref={button}
        type="button"
        aria-label={`About ${label}`}
        aria-describedby={id}
        onPointerDown={(e) => {
          pointer.current = e.pointerType;
          pressing.current = true;
        }}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
        // Keyboard focus opens it; focus that comes from a press is left to the click.
        onFocus={() => !pressing.current && setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          pressing.current = false;
          // A tap toggles the tooltip; hover and keyboard focus already opened it.
          if (e.detail > 0 && pointer.current !== 'mouse') setOpen((o) => !o);
        }}
        className="relative z-10 -my-1 ml-0.5 inline-grid size-5 place-items-center rounded-full align-middle sm:ml-1 sm:size-6 text-fd-muted-foreground transition-colors hover:text-fd-foreground focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none"
      >
        <Info className="size-3.5" />
      </button>
      <span
        ref={tip}
        id={id}
        role="tooltip"
        hidden={!open}
        style={{ position: 'fixed', ...style }}
        className="z-50 rounded-lg border whitespace-normal border-fd-border bg-fd-popover px-3 py-2 text-[13px] leading-relaxed font-normal text-fd-popover-foreground shadow-md"
      >
        {text}
      </span>
    </>
  );
}
