'use client';
import { useSyncExternalStore } from 'react';
import { CopyCommand } from '@/components/downloads';
import { detectPlatform } from '@/lib/releases';

const unix = 'curl -fsSL https://vexlang.org/install.sh | sh';
const windows = 'irm https://vexlang.org/install.ps1 | iex';

const subscribe = () => () => {};
const isWindows = () => detectPlatform()?.startsWith('windows') ?? false;

/// The install command for the visitor's system: the shell script, or PowerShell on Windows.
export function HeroInstall() {
  const win = useSyncExternalStore(subscribe, isWindows, () => false);
  return (
    <div className="w-full max-w-xl">
      <CopyCommand command={win ? windows : unix} os={win ? 'windows' : 'unix'} size="lg" />
      <p className="mt-2.5 text-[13px] text-fd-muted-foreground">
        {win ? 'PowerShell on Windows' : 'macOS and Linux'}. No administrator rights needed.
      </p>
    </div>
  );
}
