import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { pageMetadata } from '@/lib/metadata';
import { langRepo } from '@/lib/shared';
import { team } from '@/lib/team';
import { Footer } from '@/components/home/footer';

const member = team.find((m) => m.slug === 'irshad')!;

export const metadata: Metadata = pageMetadata({
  title: 'A note from Irshad',
  description: 'Why I started Vex, where it is going, and how you can help build it.',
  path: '/team/irshad',
});

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-12 mb-4 font-display text-2xl font-light tracking-tight text-fd-foreground">{children}</h2>;
}

export default function IrshadPage() {
  return (
    <>
      <main>
        <header className="border-b border-fd-border">
          <div className="mx-auto max-w-3xl px-4 pt-14 pb-12 md:px-6">
            <Link href="/team" className="inline-flex items-center gap-1 text-sm text-fd-muted-foreground hover:text-fd-foreground">
              <ArrowLeft className="size-4" /> Team
            </Link>
            <p className="mt-10 mb-3 text-[13px] font-semibold tracking-[0.12em] text-ocean uppercase dark:text-blue-400">A note to the community</p>
            <h1 className="font-display text-4xl font-light tracking-tight text-fd-foreground md:text-5xl">Hi, I&apos;m Irshad.</h1>
            <div className="mt-8 flex items-center gap-4">
              <img src={member.avatar} alt={member.name} width={64} height={64} className="size-16 rounded-full border border-fd-border object-cover" />
              <div>
                <p className="font-semibold text-fd-foreground">{member.name}</p>
                <p className="text-sm text-fd-muted-foreground">{member.role} of Vex</p>
                <div className="mt-1 flex gap-4 text-sm">
                  {member.links.map((l) => (
                    <a key={l.href} href={l.href} className="text-ocean hover:underline dark:text-blue-400">
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </header>
        <article className="mx-auto max-w-3xl px-4 py-14 text-[17px] leading-relaxed text-fd-muted-foreground md:px-6 [&_p]:mt-5">
          <p className="!mt-0 text-xl leading-relaxed text-fd-foreground">
            Thank you for being here. I started Vex, and I want to tell you why, where it is going, and how you can be part
            of it.
          </p>

          <Heading>Why I started Vex</Heading>
          <p>
            I build mobile apps. Over the years I have written them in Dart, Swift and Kotlin, and I love things about each
            of them. But I kept wishing for one language that felt as friendly as those, compiled to small, fast native
            code, and took me from the first line to a store build on iOS and Android with a single toolchain.
          </p>
          <p>
            I couldn&apos;t find it, so on 24 November 2026 I wrote the first commit: a backlog and a syntax design. That
            was the start of Vex.
          </p>

          <Heading>What I believe in</Heading>
          <p>
            <span className="text-fd-foreground">Code should be easy to read.</span> If you know Dart, Swift, Kotlin or
            Go, Vex should feel familiar on day one, with less noise.
          </p>
          <p>
            <span className="text-fd-foreground">Native speed should be the default.</span> Your app shouldn&apos;t pay
            for a heavy runtime it doesn&apos;t need.
          </p>
          <p>
            <span className="text-fd-foreground">Stability comes before features.</span> Before 1.0, my first job is to
            make the language rock solid, not to add the next shiny thing.
          </p>

          <Heading>Where we are</Heading>
          <p>
            Vex is young. The 1.0 release candidate is out, the compiler and standard library grow every week, and{' '}
            <a href="https://ui.vexlang.org" className="text-ocean hover:underline dark:text-blue-400">
              Vex UI
            </a>{' '}
            is taking shape for building native interfaces. You can follow every step on the{' '}
            <Link href="/roadmap" className="text-ocean hover:underline dark:text-blue-400">
              roadmap
            </Link>
            . Things will break, and that is exactly why I need your eyes on it.
          </p>

          <Heading>How you can help</Heading>
          <p>
            Try Vex and tell me what felt wrong. Every bug report, every confusing error message, every &ldquo;why does it
            work like this?&rdquo; makes the language better. If you want to go further, read the{' '}
            <a href={`${langRepo}/blob/main/CONTRIBUTING.md`} className="text-ocean hover:underline dark:text-blue-400">
              contributing guide
            </a>{' '}
            and send a patch. No contribution is too small.
          </p>

          <Heading>Let&apos;s build it together</Heading>
          <p>
            I don&apos;t want Vex to be one person&apos;s project. I want it to be ours. Say hello on{' '}
            <a href={langRepo} className="text-ocean hover:underline dark:text-blue-400">
              GitHub
            </a>
            , connect with me on{' '}
            <a href="https://www.linkedin.com/in/irshad1212" className="text-ocean hover:underline dark:text-blue-400">
              LinkedIn
            </a>
            , or write to{' '}
            <a href="mailto:hello@vexlang.org" className="text-ocean hover:underline dark:text-blue-400">
              hello@vexlang.org
            </a>
            .
          </p>
          <p className="!mt-10 text-fd-foreground">
            Thank you,
            <br />
            <span className="font-display text-2xl font-light">Irshad</span>
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
