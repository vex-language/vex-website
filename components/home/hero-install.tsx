'use client';
import { Check, Copy } from 'lucide-react';
import { useState, useSyncExternalStore } from 'react';
import { track } from '@/lib/analytics';
import { detectPlatform } from '@/lib/releases';

const unix = 'curl -fsSL https://vexlang.org/install.sh | sh';
const windows = 'irm https://vexlang.org/install.ps1 | iex';

const subscribe = () => () => {};
const isWindows = () => detectPlatform()?.startsWith('windows') ?? false;

/// The install command for the visitor's system, with a copy button: the shell script, or PowerShell on Windows.
export function HeroInstall() {
  const win = useSyncExternalStore(subscribe, isWindows, () => false);
  const [copied, setCopied] = useState(false);
  const command = win ? windows : unix;
  return (
    <div className="flex w-full max-w-xl min-w-0 items-center gap-2 rounded-xl border border-fd-border bg-fd-card py-3 pr-3 pl-4 dark:border-slate-800 dark:bg-code">
      <code className="min-w-0 flex-1 overflow-x-auto font-mono text-sm whitespace-nowrap text-slate-900 [font-variant-ligatures:none] dark:text-slate-200">
        <span className="text-slate-500 select-none dark:text-slate-400">$ </span>
        {command}
      </code>
      <button
        type="button"
        aria-label={`Copy ${command}`}
        onClick={() =>
          navigator.clipboard?.writeText(command).then(() => {
            track('install_command_copied', { os: win ? 'windows' : 'unix', page: '/' });
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          })
        }
        className="grid size-7 shrink-0 place-items-center rounded-md text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
      >
        {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      </button>
    </div>
  );
}
