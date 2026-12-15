import Link from 'next/link';
import { ArrowRight, Database, Library, Network, SquareTerminal } from 'lucide-react';

const cases = [
  {
    icon: SquareTerminal,
    title: 'Command-line tools',
    body: 'Arguments, files, processes and the environment, in one native binary per platform.',
    href: '/docs/stdlib/os',
  },
  {
    icon: Network,
    title: 'Network services',
    body: 'TCP, UDP and TLS servers and clients on an async event loop, plus an HTTP client.',
    href: '/docs/stdlib/net',
  },
  {
    icon: Database,
    title: 'Data and storage',
    body: 'Built-in SQLite, JSON that decodes into your types, and file and folder access.',
    href: '/docs/stdlib/sqlite',
  },
  {
    icon: Library,
    title: 'Native libraries',
    body: 'Wrap existing C libraries, or ship Vex as a static or shared library with a C header.',
    href: '/docs/projects/c-guide',
  },
];

/// What developers build with Vex today, each linking to the guide or reference for it.
export function UseCases() {
  return (
    <section className="border-b border-fd-border">
      <div className="mx-auto max-w-[1120px] px-5 py-16 md:px-8 md:py-24">
        <h2 className="font-display text-[32px] leading-tight font-light tracking-[-0.02em] text-fd-foreground md:text-[40px]">Build with Vex</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-12 lg:gap-5 xl:grid-cols-4">
          {cases.map(({ icon: Icon, title, body, href }) => (
            <article key={title} className="group relative flex flex-col rounded-xl border border-fd-border bg-fd-card p-6 transition-colors hover:border-fd-foreground/20 dark:bg-fd-card/60">
              <Icon className="size-6 text-fd-foreground" strokeWidth={1.5} aria-hidden />
              <h3 className="mt-5 font-display text-xl text-fd-foreground">{title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-fd-muted-foreground">{body}</p>
              <Link
                href={href}
                className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-medium text-fd-primary underline-offset-4 after:absolute after:inset-0 after:rounded-xl group-hover:underline"
                aria-label={`Learn more about ${title.toLowerCase()}`}
              >
                Learn more <ArrowRight className="size-3.5" aria-hidden />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
