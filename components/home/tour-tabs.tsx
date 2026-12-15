'use client';
import { type CSSProperties, Fragment, type KeyboardEvent, useId, useRef, useState } from 'react';
import { cn } from '@/lib/cn';
import type { Token } from './terminal';

/// One example in the [TourTabs]: its highlighted lines and what it printed.
export interface TourSample {
  id: string;
  label: string;
  code: string;
  lines: Token[][];
  output: string;
}

/// The widest line across all samples, so the font can shrink on narrow screens until it fits.
const widest = (samples: TourSample[]) => Math.max(...samples.flatMap((s) => s.code.split('\n').map((l) => l.length)));

/// The code and output of one sample.
function Panel({ sample }: { sample: TourSample }) {
  return (
    <>
      <pre className="px-4 py-4 text-slate-800 sm:px-6 sm:py-5 dark:text-slate-200">
        {sample.lines.map((line, l) => (
          <Fragment key={l}>
            {l > 0 && '\n'}
            {line.map((t, k) => (
              <span key={k} className="vx-token" style={{ '--light': t.light, '--dark': t.dark } as CSSProperties}>
                {t.text}
              </span>
            ))}
          </Fragment>
        ))}
      </pre>
      <div className="flex-1 border-t border-fd-border bg-fd-card px-4 py-4 text-slate-700 sm:px-6 dark:border-slate-800 dark:bg-term dark:text-slate-300">
        <p>
          <span className="text-slate-500 select-none dark:text-slate-400">$ </span>
          <span className="text-slate-900 dark:text-slate-100">vex run main.vx</span>
        </p>
        <pre className="text-slate-600 dark:text-slate-400">{sample.output}</pre>
      </div>
    </>
  );
}

/// Tabs of short programs, each shown with the output vex printed for it.
export function TourTabs({ samples }: { samples: TourSample[] }) {
  const base = useId();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const cols = widest(samples);

  const select = (i: number) => {
    const next = (i + samples.length) % samples.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: samples.length - 1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    select(keys[e.key]);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-12">
      <div role="tablist" aria-label="Examples" onKeyDown={onKey} className="grid grid-cols-4 gap-1 lg:flex lg:flex-col lg:gap-0.5">
        {samples.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            id={`${base}-tab-${s.id}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls={`${base}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              'rounded-md px-1 py-2 text-center text-[13px] font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none sm:text-sm lg:px-4 lg:py-2.5 lg:text-left',
              i === active ? 'bg-fd-muted text-fd-foreground' : 'text-fd-muted-foreground hover:text-fd-foreground',
            )}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div
        id={`${base}-panel`}
        role="tabpanel"
        aria-labelledby={`${base}-tab-${samples[active].id}`}
        tabIndex={0}
        className="grid overflow-hidden rounded-xl border border-fd-border bg-fd-background font-mono leading-[1.65] [font-variant-ligatures:none] focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none dark:border-slate-800 dark:bg-code"
        // The font shrinks on narrow screens until the widest line fits; 4.5rem is the page and panel padding.
        style={{ fontSize: `min(13px, calc((100vw - 4.5rem) / ${(cols * 0.6).toFixed(2)}))` }}
      >
        {/* Every sample, invisible, so the panel keeps the height of the tallest and doesn't jump between tabs. */}
        {samples.map((s, i) => (
          <div key={s.id} aria-hidden={i !== active} className={cn('flex flex-col [grid-area:1/1]', i !== active && 'invisible')}>
            <Panel sample={s} />
          </div>
        ))}
      </div>
    </div>
  );
}
