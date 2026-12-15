import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BookOpen, Download, Users } from 'lucide-react';
import { langRepo } from '@/lib/shared';

const actions = [
  { icon: Download, title: 'Install', line: 'Set up the toolchain with one command.', href: '/docs/install', id: 'install' },
  { icon: BookOpen, title: 'Learn', line: 'Take the tour, then the language guide.', href: '/docs/tour', id: 'learn' },
  { icon: Users, title: 'Community', line: 'Report issues and contribute on GitHub.', href: langRepo, id: 'community' },
];

/// The closing call to action: install, learn and take part.
export function GetStarted() {
  return (
    <section className="border-b border-fd-border bg-fd-card dark:bg-fd-card/40">
      <div className="mx-auto max-w-[1120px] px-5 py-16 md:px-8 md:py-24">
        <h2 className="font-display text-[32px] leading-tight font-light tracking-[-0.02em] text-fd-foreground md:text-[40px]">Get started</h2>
        <div className="mt-8 grid gap-4 md:mt-12 md:grid-cols-3 lg:gap-5">
          {actions.map(({ icon: Icon, title, line, href, id }) => (
            <Link
              key={id}
              href={href}
              data-get-started={id === 'install' ? 'closing' : undefined}
              className="group flex flex-col rounded-xl border border-fd-border bg-fd-background p-6 transition-colors hover:border-fd-foreground/25 focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none"
            >
              <span className="flex items-center justify-between">
                <Icon className="size-6 text-fd-foreground" strokeWidth={1.5} aria-hidden />
                {href.startsWith('http') ? (
                  <ArrowUpRight className="size-4 text-fd-muted-foreground transition-colors group-hover:text-fd-foreground" aria-hidden />
                ) : (
                  <ArrowRight className="size-4 text-fd-muted-foreground transition-colors group-hover:text-fd-foreground" aria-hidden />
                )}
              </span>
              <span className="mt-5 font-display text-xl text-fd-foreground">{title}</span>
              <span className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">{line}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
