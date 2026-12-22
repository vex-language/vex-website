import Link from 'next/link';
import { Logo } from '@/components/logo';
import { langRepo } from '@/lib/shared';
import { release } from './release';

const columns = [
  { title: 'Learn', links: [['Get started', '/docs'], ['Install', '/docs/install'], ['Language tour', '/docs/tour'], ['Examples', '/docs/examples']] },
  { title: 'Reference', links: [['Language guide', '/docs/language'], ['Standard library', '/docs/stdlib'], ['The vex command', '/docs/tools/cli'], ['Compile errors', '/docs/tools/compile-errors']] },
  { title: 'Project', links: [['Roadmap', '/roadmap'], ['Benchmarks', '/benchmarks'], ['Design notes', '/docs/internals/compiler'], ['Brand', '/brand'], ['Team', '/team'], ['Vex UI', 'https://ui.vexlang.org'], ['Privacy', '/privacy']] },
  { title: 'Community', links: [['Blog', '/blog'], ['GitHub', langRepo], ['Contributing', `${langRepo}/blob/main/CONTRIBUTING.md`], ['Security policy', `${langRepo}/blob/main/SECURITY.md`], ['Code of conduct', `${langRepo}/blob/main/CODE_OF_CONDUCT.md`]] },
];

/// The GitHub mark, from GitHub's Octicons.
function GitHubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden className={className}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

/// The site footer.
export function Footer() {
  return (
    <footer className="border-t border-fd-border bg-fd-background">
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-10 md:px-6">
        <div className="mb-12 grid gap-10 md:grid-cols-[minmax(0,1fr)_auto]">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-fd-muted-foreground">A compiled, statically typed, general-purpose programming language.</p>
            <a href={langRepo} aria-label="Vex on GitHub" className="mt-5 inline-flex text-fd-muted-foreground transition-colors hover:text-fd-foreground">
              <GitHubMark className="size-5" />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 sm:gap-8 lg:gap-16">
            {columns.map((c) => (
              <div key={c.title}>
                <h4 className="mb-4 text-sm font-semibold text-fd-foreground">{c.title}</h4>
                <ul className="grid gap-2.5">
                  {c.links.map(([label, href]) => (
                    <li key={label}>
                      <Link href={href} className="text-sm whitespace-nowrap text-fd-muted-foreground transition-colors hover:text-fd-foreground">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-fd-border pt-6 text-[13px] text-fd-muted-foreground">
          <span>© 2026 The Vex authors.</span>
          <span>Vex {release} · Beta</span>
        </div>
      </div>
    </footer>
  );
}
