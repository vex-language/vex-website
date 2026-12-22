'use client';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { type ReactNode, useEffect, useState, useSyncExternalStore } from 'react';
import { CopyCommand } from '@/components/downloads';
import { track } from '@/lib/analytics';
import { cn } from '@/lib/cn';
import { detectPlatform, pickReleases, releasesApi } from '@/lib/releases';

type System = 'macos' | 'linux' | 'windows';

const code = 'rounded-md border border-fd-border bg-fd-muted px-1.5 py-0.5 font-mono text-[13px] text-fd-foreground';

const systems: { id: System; label: string; command: string; notes: ReactNode[] }[] = [
  {
    id: 'macos',
    label: 'macOS',
    command: 'curl -fsSL https://vexlang.org/install.sh | sh',
    notes: [
      <>
        Needs Apple&apos;s Command Line Tools. If you don&apos;t have them, run <code className={code}>xcode-select --install</code> first.
      </>,
      <>
        Prefer Homebrew? <code className={code}>brew tap vex-language/tap && brew trust vex-language/tap && brew install vex-language/tap/vex</code>{' '}
        Homebrew gets 1.0.0 at the final release; until then it has 0.3.1.
      </>,
    ],
  },
  {
    id: 'linux',
    label: 'Linux',
    command: 'curl -fsSL https://vexlang.org/install.sh | sh',
    notes: [
      <>Needs glibc 2.35 or newer: Ubuntu 22.04, Debian 12, Fedora 36 or later.</>,
      <>
        Prefer Homebrew? <code className={code}>brew tap vex-language/tap && brew trust vex-language/tap && brew install vex-language/tap/vex</code>{' '}
        Homebrew gets 1.0.0 at the final release; until then it has 0.3.1.
      </>,
    ],
  },
  {
    id: 'windows',
    label: 'Windows',
    command: 'irm https://vexlang.org/install.ps1 | iex',
    notes: [<>Run it in PowerShell. No Visual Studio or WSL is needed.</>],
  },
];

const subscribe = () => () => {};
const detectSystem = () => (detectPlatform()?.split('-')[0] as System | undefined) ?? null;

/// The install command for each system, opened on the visitor's own.
export function InstallCommand() {
  const mine = useSyncExternalStore(subscribe, detectSystem, () => null);
  const [picked, setPicked] = useState<System | null>(null);
  const system = picked ?? mine ?? 'macos';
  const detected = picked === null && mine !== null;

  const current = systems.find((s) => s.id === system)!;

  return (
    <div className="not-prose my-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Operating system" className="inline-flex rounded-xl border border-fd-border bg-fd-muted p-1">
          {systems.map((s) => (
            <button
              key={s.id}
              role="tab"
              type="button"
              aria-selected={system === s.id}
              onClick={() => {
                setPicked(s.id);
                track('install_os_selected', { os: s.id });
              }}
              className={cn(
                'rounded-lg px-4 py-1.5 text-sm transition-colors',
                system === s.id ? 'bg-fd-background font-semibold text-fd-foreground shadow-sm' : 'font-medium text-fd-muted-foreground hover:text-fd-foreground',
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
        {detected && <p className="text-[13px] text-fd-muted-foreground">Chosen for your system</p>}
      </div>
      <CopyCommand command={current.command} os={current.id} size="lg" />
      <div className="mt-3 grid gap-2 text-sm leading-relaxed text-fd-muted-foreground">
        {current.notes.map((note, i) => (
          <p key={i}>{note}</p>
        ))}
      </div>
    </div>
  );
}

/// The newest release and a plain word about how young Vex is.
export function ReleaseNote() {
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    fetch(releasesApi, { headers: { Accept: 'application/vnd.github+json' } })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((list) => {
        const { stable, beta } = pickReleases(list);
        if (stable) setLabel(`v${stable.version}`);
        else if (beta) setLabel(`v${beta.version}`);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="not-prose my-6 flex flex-wrap items-center gap-x-3 gap-y-2">
      <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-deep dark:bg-blue-950 dark:text-blue-200">{label ?? 'Beta'}</span>
      <p className="text-sm text-fd-muted-foreground">Vex is young. Expect rough edges, and tell us when you hit one.</p>
    </div>
  );
}

/// A link to the page to read after this one.
export function NextPage({ href, title, description }: { href: string; title: string; description: string }) {
  return (
    <Link
      href={href}
      className="not-prose group mt-10 flex items-center gap-5 rounded-2xl bg-fd-accent px-6 py-5 transition-colors hover:bg-blue-100 dark:hover:bg-blue-900/60"
    >
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold tracking-[0.08em] text-fd-primary">NEXT</p>
        <p className="mt-1 font-display text-2xl text-fd-foreground">{title}</p>
        <p className="mt-1 text-[15px] text-fd-muted-foreground">{description}</p>
      </div>
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-fd-primary text-fd-primary-foreground transition-transform group-hover:translate-x-0.5">
        <ArrowRight className="size-5" />
      </span>
    </Link>
  );
}
