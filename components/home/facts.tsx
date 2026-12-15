import Link from 'next/link';
import { getBenchmarks } from '@/lib/data';
import { formatBytes, formatTime } from '@/lib/format';
import { cn } from '@/lib/cn';

interface Fact {
  value: string;
  label: string;
  detail: string;
  href?: string;
  mono?: boolean;
}

const nb = '\u00a0';
const ms = (seconds: number) => `${Math.round(seconds * 1000).toLocaleString('en')}${nb}ms`;
/// Returns [text] with no-break spaces and hyphens, so a number stays with its unit, language and version.
const keep = (text: string) => text.replaceAll(' ', nb).replaceAll('-', '\u2011');

/// The four facts that matter most when evaluating Vex, linking to their evidence where the site shows it.
export function Facts() {
  const data = getBenchmarks();
  const mean = (bench: string, lang: string) => data?.results.find((r) => r.benchmark === bench && r.language === lang)?.mean;
  const [hello, helloC, helloGo] = ['vex', 'c', 'go'].map((l) => mean('hello', l));
  const trees = (lang: string) => data?.results.find((r) => r.benchmark === 'trees' && r.language === lang);
  const [treesVex, treesC, treesGo, treesKotlin] = ['vex', 'c', 'go', 'kotlin'].map(trees);
  const facts: Fact[] = [];
  if (data?.helloSize) {
    const { bytes, version, platform, command } = data.helloSize;
    facts.push({
      value: keep(formatBytes(bytes)),
      label: 'Hello world binary',
      detail: `${keep(version.replace(/^vex/, 'Vex'))} on ${keep(platform)}: ${command}`,
    });
  }
  if (data && hello && helloC && helloGo) {
    // The timings may come from an older build than the binary size above, so they name their own build and date.
    const build = data.languages.find((l) => l.id === 'vex')?.version?.replace(/^vex (\S+?)(\+.*)?$/, 'Vex $1') ?? 'Vex';
    const date = new Date(data.date).toLocaleDateString('en', { month: 'short', day: 'numeric', timeZone: 'UTC' });
    facts.push({
      value: keep(formatTime(hello)),
      label: 'Start-up time',
      detail: `Hello world, ${keep(build)}, ${keep(date)}, ${keep(data.machine.cpu)}; ${keep(`C ${formatTime(helloC)}`)}, ${keep(`Go ${formatTime(helloGo)}`)}`,
      href: '/benchmarks',
    });
  }
  if (treesVex && treesC && treesGo && treesKotlin) {
    facts.push({
      value: ms(treesVex.mean),
      label: `Binary trees ${keep('(allocation + GC)')}`,
      detail: `C malloc/free ${ms(treesC.mean)}, Go${nb}${ms(treesGo.mean)}, Kotlin${nb}${ms(treesKotlin.mean)}; peak memory ${keep(formatBytes(treesVex.memory))} vs ${keep(`C ${formatBytes(treesC.memory)}`)}`,
      href: '/benchmarks',
    });
  }
  facts.push({
    value: 'extern fn',
    label: 'Calls C directly',
    detail: 'Declare a C function in Vex and call it directly; no header or binding layer for functions.',
    href: '/docs/projects/c-interop',
    mono: true,
  });

  return (
    <section className="border-b border-fd-border">
      <dl className="mx-auto grid max-w-[1120px] grid-cols-2 px-5 md:px-8 lg:grid-cols-4">
        {facts.map((f, i) => (
          <div
            key={f.label}
            className={cn(
              'group relative flex flex-col border-fd-border py-8 lg:px-7 lg:py-12 lg:first:pl-0 lg:last:pr-0',
              i % 2 ? 'border-l pl-5' : 'pr-5',
              i > 1 && 'border-t lg:border-t-0',
              i === 2 && 'lg:border-l lg:pl-7',
            )}
          >
            <dt className="order-2 mt-2 text-sm font-medium text-fd-foreground">
              {f.href ? (
                <Link href={f.href} className="after:absolute after:inset-0 group-hover:underline group-hover:underline-offset-4">
                  {f.label}
                </Link>
              ) : (
                f.label
              )}
            </dt>
            <dd
              className={cn(
                'order-1 text-fd-foreground tabular-nums',
                f.mono ? 'font-mono text-[26px] leading-[44px] tracking-tight sm:text-[32px] lg:text-[30px] xl:text-[34px]' : 'font-display text-[34px] leading-[44px] font-light tracking-[-0.02em] sm:text-[40px] lg:text-[38px] xl:text-[44px]',
              )}
            >
              {f.value}
            </dd>
            <dd className="order-3 mt-1.5 text-[13px] leading-relaxed text-fd-muted-foreground">{f.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
