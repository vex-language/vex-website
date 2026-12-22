import Link from 'next/link';
import { ArrowRight, Laptop, Monitor, Server, Smartphone, TabletSmartphone } from 'lucide-react';

const code = 'font-mono text-[0.9em] whitespace-nowrap text-fd-foreground';

/// Systems Vex 1.0.0-rc.1 builds for, as `vex help build` lists their targets.
const platforms = [
  { icon: Laptop, name: 'macOS', arch: 'arm64 · x64' },
  { icon: Server, name: 'Linux', arch: 'x64 · arm64 · armv7' },
  { icon: Monitor, name: 'Windows', arch: 'x64' },
  { icon: Smartphone, name: 'iOS', arch: 'arm64' },
  { icon: TabletSmartphone, name: 'Android', arch: 'arm64 · armv7 · x64' },
];

/// The systems Vex builds for, and how to build for another one.
export function Platforms() {
  return (
    <section className="border-b border-fd-border">
      <div className="mx-auto max-w-[1120px] px-5 py-16 md:px-8 md:py-24">
        <h2 className="font-display text-[32px] leading-tight font-light tracking-[-0.02em] text-fd-foreground md:text-[40px]">Runs everywhere</h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-fd-muted-foreground md:text-base">
          Build for another system with <code className={code}>vex build --target</code>. Apple targets build on a Mac.
        </p>
        <ul className="mt-8 grid grid-cols-2 overflow-hidden rounded-xl border border-fd-border bg-fd-border md:mt-12 lg:grid-cols-5" style={{ gap: 1 }}>
          {platforms.map(({ icon: Icon, name, arch }) => (
            <li key={name} className="flex flex-col bg-fd-background p-5 last:col-span-2 sm:p-6 lg:last:col-span-1">
              <Icon className="size-6 text-fd-foreground" strokeWidth={1.5} aria-hidden />
              <p className="mt-4 font-display text-xl text-fd-foreground">{name}</p>
              <p className="mt-1 font-mono text-xs text-fd-muted-foreground [font-variant-ligatures:none]">{arch}</p>
            </li>
          ))}
        </ul>
        <Link href="/docs/tools/cross-builds" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-fd-primary underline-offset-4 hover:underline">
          Cross builds <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
