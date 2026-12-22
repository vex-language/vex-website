import Link from 'next/link';
import { BookOpen, Box, Bug, Cable, FlaskConical, Hammer, PackagePlus, WandSparkles } from 'lucide-react';

/// Each command is listed by `vex help` in the released vex 1.0.0-rc.1.
const tools = [
  { icon: Hammer, name: 'Build', command: 'vex build', line: 'Compile a native executable or a library.', href: '/docs/tools/cli' },
  { icon: FlaskConical, name: 'Test', command: 'vex test', line: 'Run unit and integration tests for a project.', href: '/docs/tools/testing' },
  { icon: WandSparkles, name: 'Format', command: 'vex fmt', line: 'Format code in one style, or check it in CI.', href: '/docs/tools/formatting' },
  { icon: PackagePlus, name: 'Packages', command: 'vex get', line: 'Add dependencies from git and lock versions.', href: '/docs/projects/packages' },
  { icon: Box, name: 'Language server', command: 'vex lsp', line: 'Errors, completion and navigation in your editor.', href: '/docs/tools/editors' },
  { icon: Bug, name: 'Debugger', command: 'vex dap', line: 'Breakpoints and Vex values in your editor.', href: '/docs/tools/debugging' },
  { icon: BookOpen, name: 'API docs', command: 'vex doc', line: 'Show API docs or write them as HTML pages.', href: '/docs/tools/doc' },
  { icon: Cable, name: 'C bindings', command: 'vex bind c', line: 'Generate Vex declarations from a C header.', href: '/docs/projects/c-interop#generating-declarations-vex-bind-c' },
];

/// The tools that come with every Vex install, each linking to its guide.
export function Toolchain() {
  return (
    <section className="border-b border-fd-border">
      <div className="mx-auto max-w-[1120px] px-5 py-16 md:px-8 md:py-24">
        <h2 className="font-display text-[32px] leading-tight font-light tracking-[-0.02em] text-fd-foreground md:text-[40px]">One toolchain</h2>
        <ul className="mt-8 grid overflow-hidden rounded-xl border border-fd-border bg-fd-border sm:grid-cols-2 md:mt-12 xl:grid-cols-4" style={{ gap: 1 }}>
          {tools.map(({ icon: Icon, name, command, line, href }) => (
            <li key={command} className="group relative flex flex-col bg-fd-background p-6 transition-colors hover:bg-fd-card">
              <span className="flex items-center gap-2.5">
                <Icon className="size-5 text-fd-foreground" strokeWidth={1.5} aria-hidden />
                <Link href={href} className="font-display text-lg text-fd-foreground after:absolute after:inset-0 group-hover:underline group-hover:underline-offset-4">
                  {name}
                </Link>
              </span>
              <code className="mt-3 self-start rounded-md border border-fd-border bg-fd-card px-2 py-0.5 font-mono text-[13px] text-fd-foreground [font-variant-ligatures:none] group-hover:bg-fd-background">
                {command}
              </code>
              <p className="mt-3 text-sm leading-relaxed text-fd-muted-foreground">{line}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
