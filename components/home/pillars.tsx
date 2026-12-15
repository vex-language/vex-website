import Link from 'next/link';
import { ArrowRight, Cpu, Plug, ShieldCheck, Workflow } from 'lucide-react';

const code = 'font-mono text-[0.9em] whitespace-nowrap text-fd-foreground';

const pillars = [
  {
    icon: Cpu,
    title: 'Native',
    topic: 'native compilation',
    body: <>Vex compiles ahead of time, through C, to a native executable for each target platform.</>,
    href: '/docs/internals/compiler',
  },
  {
    icon: ShieldCheck,
    title: 'Safe',
    topic: 'safety',
    body: (
      <>
        A garbage collector manages memory, optional types rule out null crashes, and every call that can throw an error is marked with <code className={code}>try</code>.
      </>
    ),
    href: '/docs/language/optionals',
  },
  {
    icon: Workflow,
    title: 'Concurrent',
    topic: 'concurrency',
    body: (
      <>
        <code className={code}>async</code> and <code className={code}>await</code> keep I/O responsive, and isolates run work in parallel on other cores; they share no Vex memory, so Vex code has no data races.
      </>
    ),
    href: '/docs/concurrency',
  },
  {
    icon: Plug,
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

/// The four capabilities that define Vex, each linking to its documentation.
export function Pillars() {
  return (
    <section className="border-b border-fd-border">
      <div className="mx-auto grid max-w-[1120px] gap-x-10 gap-y-12 px-5 py-16 sm:grid-cols-2 md:px-8 md:py-20 lg:grid-cols-4">
        {pillars.map(({ icon: Icon, title, topic, body, href }) => (
          <article key={title} className="flex flex-col">
            <span className="mb-5 grid size-10 place-items-center rounded-lg border border-fd-border bg-fd-card text-fd-foreground">
              <Icon className="size-5" strokeWidth={1.75} aria-hidden />
            </span>
            <h3 className="font-display text-[22px] leading-snug text-fd-foreground">{title}</h3>
            <p className="mt-2 flex-1 text-[15px] leading-relaxed text-fd-muted-foreground">{body}</p>
            <Link
              href={href}
              className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-medium text-fd-primary underline-offset-4 hover:underline"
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
