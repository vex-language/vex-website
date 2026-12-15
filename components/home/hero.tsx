import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { codeToTokens } from 'shiki';
import { Button } from '@/components/ui/button';
import vexGrammar from '@/lib/vex/vex.tmLanguage.json';
import vexTheme from '@/lib/vex/theme.json';
import vexLightTheme from '@/lib/vex/theme-light.json';
import { FadeIn } from './fade-in';
import { HeroInstall } from './hero-install';
import { sequences } from './sequences';
import { Terminal } from './terminal';

/// The current pre-release, as published on GitHub Releases.
const release = '0.3.1';

/// Returns the lines of Vex [code] as runs of text with their colours in the light and dark code themes.
async function tokenize(code: string) {
  const { tokens } = await codeToTokens(code, {
    lang: vexGrammar as never,
    themes: { light: vexLightTheme as never, dark: vexTheme as never },
    defaultColor: false,
  });
  return tokens.map((line) =>
    line.map((t) => {
      const style = (t.htmlStyle ?? {}) as Record<string, string>;
      return { text: t.content, light: style['--shiki-light'], dark: style['--shiki-dark'] };
    }),
  );
}

/// The first section: status, headline, install command and a terminal running real programs.
export async function Hero() {
  const programs = await Promise.all(sequences.map(async (s) => ({ ...s, lines: await tokenize(s.code) })));
  return (
    <section className="border-b border-fd-border">
      <div className="mx-auto grid max-w-[1120px] grid-cols-[minmax(0,1fr)] gap-12 px-5 pt-16 pb-20 md:px-8 md:pt-24 md:pb-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:gap-14 xl:grid-cols-[minmax(0,1fr)_minmax(0,500px)] xl:gap-16">
        <div className="flex min-w-0 flex-col items-start lg:justify-between">
          <Link
            href="/docs/install"
            className="inline-flex items-center gap-2 rounded-full border border-fd-border px-3 py-1 text-[13px] text-fd-muted-foreground transition-colors hover:text-fd-foreground"
          >
            <span className="font-medium text-fd-foreground">Beta</span>
            <span aria-hidden className="h-3 w-px bg-fd-border" />
            {release} pre-release
          </Link>
          <div className="mt-8 lg:my-8">
            <h1 className="font-display text-[44px] leading-[1.05] font-light tracking-[-0.025em] text-fd-foreground sm:text-[56px] lg:text-[52px] xl:text-[64px]">
              Readable code.
              <br />
              Native binaries.
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-fd-muted-foreground md:text-lg">
              A modern language for fast, compact programs, from command-line tools to small devices.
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
          </div>
          <div className="mt-10 w-full lg:mt-0">
            <HeroInstall />
          </div>
        </div>
        <FadeIn delay={0.1} className="min-w-0 lg:h-full">
          <Terminal sequences={programs} />
        </FadeIn>
      </div>
    </section>
  );
}
