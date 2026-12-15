'use client';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { type CSSProperties, Fragment, type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { cn } from '@/lib/cn';

/// A run of highlighted text with its colour in the light and dark themes.
export interface Token {
  text: string;
  light?: string;
  dark?: string;
}

/// A shell command and what it printed.
export interface Step {
  command: string;
  output: string;
}

/// A program shown in the [Terminal]: its highlighted lines and the commands run on it.
export interface Sequence {
  id: string;
  label: string;
  code: string;
  lines: Token[][];
  steps: Step[];
}

/// How far the animation has got: characters of code typed, the current command and its progress.
interface Frame {
  seq: number;
  typed: number;
  step: number;
  chars: number;
  shown: boolean;
  delay: number;
}

/// Returns a repeatable jitter in [-1, 1] for step [i], so typing looks natural and renders the same every time.
const jitter = (i: number) => Math.sin(i * 12.9898) * 0.5 + Math.sin(i * 4.1414) * 0.5;

/// Returns every frame of the animation: typing each program, then typing and running its commands.
function buildFrames(sequences: Sequence[]): Frame[] {
  const frames: Frame[] = [];
  sequences.forEach((s, seq) => {
    frames.push({ seq, typed: 0, step: 0, chars: 0, shown: false, delay: 400 });
    for (let typed = 1; typed <= s.code.length; typed++) {
      const prev = s.code[typed - 2];
      // Indentation appears at once, as an editor inserts it.
      if (s.code[typed - 1] === ' ' && (prev === '\n' || prev === ' ')) continue;
      frames.push({ seq, typed, step: 0, chars: 0, shown: false, delay: s.code[typed - 1] === '\n' ? 70 : 18 + jitter(typed) * 6 });
    }
    frames[frames.length - 1].delay = 500;
    const typed = s.code.length;
    s.steps.forEach((step, i) => {
      for (let chars = 1; chars <= step.command.length; chars++) {
        frames.push({ seq, typed, step: i, chars, shown: false, delay: 24 + jitter(chars + i * 50) * 6 });
      }
      // The pause while the command runs.
      frames[frames.length - 1].delay = step.command.startsWith('vex') ? 400 : 200;
      frames.push({ seq, typed, step: i, chars: step.command.length, shown: true, delay: 350 });
    });
    frames[frames.length - 1].delay = 2200;
  });
  return frames;
}

/// Renders the first [count] characters of the highlighted [lines].
function Code({ lines, count, caret }: { lines: Token[][]; count: number; caret: boolean }) {
  let left = count;
  const out: ReactNode[] = [];
  for (let l = 0; l < lines.length; l++) {
    const parts: ReactNode[] = [];
    for (let t = 0; t < lines[l].length && left > 0; t++) {
      const { text, light, dark } = lines[l][t];
      const shown = text.slice(0, left);
      left -= shown.length;
      parts.push(
        <span key={t} className="vx-token" style={{ '--light': light, '--dark': dark } as CSSProperties}>
          {shown}
        </span>,
      );
    }
    const last = left === 0 || l === lines.length - 1;
    out.push(
      <Fragment key={l}>
        {parts}
        {caret && last && <span className="vx-caret" />}
        {!last && '\n'}
      </Fragment>,
    );
    if (last) break;
    left -= 1;
  }
  return <>{out}</>;
}

const mono = 'font-mono [font-variant-ligatures:none] text-[11.5px] leading-[19px] whitespace-pre-wrap break-words sm:text-[13px] sm:leading-[21px]';

/// The editor and shell panes for one program at one point of the animation.
function Screen({ seq, frame, caret, rows }: { seq: Sequence; frame: Omit<Frame, 'seq' | 'delay'>; caret: boolean; rows: number }) {
  const typing = frame.typed < seq.code.length;
  return (
    <div className="flex h-full flex-col">
      <pre className={cn(mono, 'px-4 py-4 text-slate-800 sm:px-6 dark:text-slate-200')} style={{ minHeight: `calc(${rows}lh + 2rem)` }}>
        <Code lines={seq.lines} count={frame.typed} caret={caret && typing} />
      </pre>
      <div className={cn(mono, 'flex-1 border-t border-fd-border bg-fd-card px-4 py-4 text-slate-700 sm:px-6 dark:border-slate-800 dark:bg-term dark:text-slate-300')}>
        {seq.steps.map((step, i) => {
          if (typing || i > frame.step) return null;
          const current = i === frame.step;
          const chars = current ? frame.chars : step.command.length;
          const ran = !current || frame.shown;
          return (
            <Fragment key={i}>
              <p>
                <span className="text-slate-500 select-none dark:text-slate-400">$ </span>
                <span className="text-slate-900 dark:text-slate-100">{step.command.slice(0, chars)}</span>
                {caret && current && !ran && <span className="vx-caret" />}
              </p>
              {ran && <p className="mb-1.5 text-slate-600 dark:text-slate-400">{step.output}</p>}
            </Fragment>
          );
        })}
        {typing && <p className="text-slate-500 select-none dark:text-slate-400">$</p>}
      </div>
    </div>
  );
}

/// A terminal that types short programs, runs them with vex and prints their real output.
///
/// It shows each finished program at once when the reader prefers reduced motion, and pauses while off screen.
export function Terminal({ sequences }: { sequences: Sequence[] }) {
  const frames = useMemo(() => buildFrames(sequences), [sequences]);
  const done = frames.length - 1;
  const rows = Math.max(...sequences.map((s) => s.lines.length));
  const [step, setStep] = useState(0);
  const [still, setStill] = useState(false);
  const [stillSeq, setStillSeq] = useState(0);
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setStill(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (still || !visible || step >= done) return;
    const id = setTimeout(() => setStep((s) => s + 1), frames[step].delay);
    return () => clearTimeout(id);
  }, [still, visible, step, done, frames]);

  const finishedFrame = (s: Sequence) => ({ typed: s.code.length, step: s.steps.length - 1, chars: Infinity, shown: true });
  const seqIndex = still ? stillSeq : frames[step].seq;
  const seq = sequences[seqIndex];
  const frame = still ? finishedFrame(seq) : frames[step];
  const finished = !still && step >= done;

  return (
    <div ref={root} className="flex h-full flex-col overflow-hidden rounded-xl border border-fd-border bg-fd-background shadow-sm dark:border-slate-800 dark:bg-code">
      <div className="flex items-center gap-3 border-b border-fd-border bg-fd-muted py-2 pr-2 pl-4 dark:border-slate-800 dark:bg-[#0f172a]">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
          <span className="size-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
          <span className="size-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
        </div>
        <p className="flex-1 truncate text-center font-mono text-xs text-slate-600 dark:text-slate-400" aria-hidden>
          main.vx
        </p>
        <div className="flex gap-0.5">
          {still &&
            sequences.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={i === stillSeq}
                onClick={() => setStillSeq(i)}
                className={cn('rounded-md px-2 py-1 text-xs transition-colors hover:text-fd-foreground dark:hover:text-slate-100', i === stillSeq ? 'text-fd-foreground dark:text-slate-100' : 'text-slate-600 dark:text-slate-400')}
              >
                {s.label}
              </button>
            ))}
          <button
            type="button"
            aria-label="Copy this program"
            onClick={() =>
              navigator.clipboard?.writeText(seq.code).then(() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              })
            }
            className="grid size-7 place-items-center rounded-md text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          </button>
          {!still && (
            <button
              type="button"
              aria-label="Replay"
              onClick={() => setStep(0)}
              disabled={!finished}
              className="grid size-7 place-items-center rounded-md text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 disabled:pointer-events-none disabled:opacity-0"
            >
              <RotateCcw className="size-3.5" />
            </button>
          )}
        </div>
      </div>
      <div className="grid flex-1 [grid-template-rows:1fr]">
        {/* Every finished program, invisible, so the window keeps the height of the tallest. */}
        {sequences.map((s) => (
          <div key={s.id} aria-hidden className="invisible [grid-area:1/1]">
            <Screen seq={s} frame={finishedFrame(s)} caret={false} rows={rows} />
          </div>
        ))}
        <div aria-hidden className="[grid-area:1/1]">
          <Screen seq={seq} frame={frame} caret={!still} rows={rows} />
        </div>
      </div>
      <div className="sr-only">
        {sequences.map((s) => (
          <div key={s.id}>
            <p>{s.label}: main.vx</p>
            <pre>{s.code}</pre>
            {s.steps.map((step) => (
              <p key={step.command}>
                $ {step.command} prints: {step.output}
              </p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
