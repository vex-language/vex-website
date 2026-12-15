import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { highlight } from '@/lib/highlight';
import { FadeIn } from './fade-in';
import { CodeTabs } from './code-tabs';
import { HeroInstall } from './hero-install';
import { samples } from './samples';

/// The current pre-release, as published on GitHub Releases.
const release = '0.3.1';

const shown = ['structs', 'errors', 'async'];

/// The first section: status, headline, install command and code samples.
export async function Hero() {
  const tabs = await Promise.all(
    samples.filter((s) => shown.includes(s.id)).map(async (s) => ({ ...s, html: await highlight(s.code) })),
  );
  return (
    <section className="border-b border-fd-border">
      <div className="mx-auto grid max-w-[1120px] grid-cols-[minmax(0,1fr)] items-center gap-12 px-5 pt-16 pb-20 md:px-8 md:pt-24 md:pb-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:gap-16">
        <div className="flex min-w-0 flex-col items-start">
          <Link
            href="/docs/install"
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-fd-border px-3 py-1 text-[13px] text-fd-muted-foreground transition-colors hover:text-fd-foreground"
          >
            <span className="font-medium text-fd-foreground">Beta</span>
            <span aria-hidden className="h-3 w-px bg-fd-border" />
            {release} pre-release
          </Link>
          <h1 className="font-display text-[44px] leading-[1.05] font-light tracking-[-0.025em] text-fd-foreground sm:text-[56px] lg:text-[64px]">
            Readable code.
            <br />
            Native binaries.
          </h1>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-fd-muted-foreground md:text-lg">
            Vex is a compiled, statically typed, general-purpose programming language with a familiar syntax. It compiles
            through C to small native executables, with no virtual machine and no runtime to install.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/docs/install" data-get-started="hero">
                Get started <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/docs/tour">Take the tour</Link>
            </Button>
          </div>
          <div className="mt-10 w-full">
            <HeroInstall />
          </div>
        </div>
        <FadeIn delay={0.1} className="min-w-0">
          <CodeTabs tabs={tabs} />
        </FadeIn>
      </div>
    </section>
  );
}
