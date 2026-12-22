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

/// The X logo.
function XMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

/// The Bluesky butterfly.
function BlueskyMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 530" fill="currentColor" aria-hidden className={className}>
      <path d="M135.72 44.03C202.216 93.951 273.74 195.17 300 249.49c26.262-54.316 97.782-155.54 164.28-205.46C512.26 8.009 590-19.862 590 68.825c0 17.712-10.155 148.79-16.111 170.07-20.703 73.984-96.144 92.854-163.25 81.433 117.3 19.964 147.14 86.092 82.697 152.22-122.39 125.59-175.91-31.511-189.63-71.766-2.514-7.38-3.69-10.832-3.708-7.896-.017-2.936-1.193.516-3.707 7.896-13.714 40.255-67.233 197.36-189.63 71.766-64.444-66.128-34.605-132.26 82.697-152.22-67.108 11.421-142.55-7.45-163.25-81.433C20.15 217.613 9.997 86.535 9.997 68.825c0-88.687 77.742-60.816 125.72-24.795z" />
    </svg>
  );
}

/// The LinkedIn logo.
function LinkedInMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

/// The project's social accounts, shown as icons under the footer's tagline.
const socials = [
  { label: 'Vex on GitHub', href: langRepo, Mark: GitHubMark },
  { label: 'Vex on X', href: 'https://x.com/vexlang', Mark: XMark },
  { label: 'Vex on Bluesky', href: 'https://bsky.app/profile/vexlang.org', Mark: BlueskyMark },
  { label: 'Vex on LinkedIn', href: 'https://www.linkedin.com/company/vexlang/', Mark: LinkedInMark },
];

/// The site footer.
export function Footer() {
  return (
    <footer className="border-t border-fd-border bg-fd-background">
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-10 md:px-6">
        <div className="mb-12 grid gap-10 md:grid-cols-[minmax(0,1fr)_auto]">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-fd-muted-foreground">A compiled, statically typed, general-purpose programming language.</p>
            <div className="mt-5 flex items-center gap-4">
              {socials.map(({ label, href, Mark }) => (
                <a key={label} href={href} aria-label={label} className="inline-flex text-fd-muted-foreground transition-colors hover:text-fd-foreground">
                  <Mark className="size-5" />
                </a>
              ))}
            </div>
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
          <span>Vex {release} · Release candidate</span>
        </div>
      </div>
    </footer>
  );
}
