import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/cn';

const code = 'font-mono text-[0.9em] whitespace-nowrap text-fd-foreground';

const pillars = [
  {
    title: 'Native',
    topic: 'native compilation',
    body: <>Vex compiles ahead of time, through C, into a native executable for each platform you target.</>,
    href: '/docs/internals/compiler',
  },
  {
    title: 'Safe',
    topic: 'safety',
    body: (
      <>
        Garbage-collected memory, optionals instead of null crashes, and <code className={code}>try</code> on every call that can throw an error.
      </>
    ),
    href: '/docs/language/optionals',
  },
  {
    title: 'Concurrent',
    topic: 'concurrency',
    body: (
      <>
        <code className={code}>async</code> and <code className={code}>await</code> for I/O; isolates run work in parallel and share no Vex memory, so Vex code has no data races.
      </>
    ),
    href: '/docs/concurrency',
  },
  {
    title: 'Interoperable',
    topic: 'C interop',
    body: (
      <>
        Declare a C function with <code className={code}>extern fn</code> and call it directly, with no header or binding layer in between.
      </>
    ),
    href: '/docs/projects/c-interop',
  },
];

/// The four capabilities that define Vex, in a band of columns, each linking to its documentation.
export function Pillars() {
  return (
    <section className="border-b border-fd-border">
      <div className="mx-auto grid max-w-[1120px] grid-cols-2 px-5 md:px-8 lg:grid-cols-4">
        {pillars.map(({ title, topic, body, href }, i) => (
          <article
            key={title}
            className={cn(
              'group relative flex flex-col border-fd-border py-8 lg:px-7 lg:py-12 lg:first:pl-0 lg:last:pr-0',
              i % 2 ? 'border-l pl-5' : 'pr-5',
              i > 1 && 'border-t lg:border-t-0',
              i === 2 && 'lg:border-l lg:pl-7',
            )}
          >
            <h3 className="font-display text-[24px] leading-[44px] font-light tracking-[-0.02em] text-fd-foreground sm:text-[40px] lg:text-[30px] xl:text-[38px]">
              {title}
            </h3>
            <p className="mt-2 flex-1 text-[13px] leading-relaxed text-fd-muted-foreground sm:text-sm">{body}</p>
            <Link
              href={href}
              className="mt-4 inline-flex items-center gap-1.5 self-start text-[13px] font-medium text-fd-primary underline-offset-4 after:absolute after:inset-0 group-hover:underline sm:text-sm"
              aria-label={`Learn more about ${topic}`}
            >
              Learn more <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
