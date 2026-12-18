import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';
import { pageMetadata } from '@/lib/metadata';
import { langRepo } from '@/lib/shared';
import { contacts, team } from '@/lib/team';
import { PageHeader } from '@/components/pages/page-header';
import { Footer } from '@/components/home/footer';

export const metadata: Metadata = pageMetadata({
  title: 'Team',
  description: 'The people who build and maintain the Vex language, and how to reach them.',
  path: '/team',
});

export default function TeamPage() {
  return (
    <>
      <main>
        <PageHeader eyebrow="Project" title="The people behind Vex">
          Vex is an open-source language for building fast, native mobile apps. It is built in the open, and anyone can
          contribute.
        </PageHeader>
        <div className="mx-auto grid max-w-6xl gap-16 px-4 py-14 md:px-6">
          <section>
            <h2 className="mb-6 font-display text-3xl font-light tracking-tight text-fd-foreground">Core team</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((m) => (
                <article key={m.slug} className="flex flex-col rounded-xl border border-fd-border p-6">
                  <img src={m.avatar} alt={m.name} width={96} height={96} className="size-24 rounded-full border border-fd-border object-cover" />
                  <h3 className="mt-5 text-lg font-semibold text-fd-foreground">{m.name}</h3>
                  <p className="font-mono text-sm text-fd-muted-foreground">@{m.handle}</p>
                  <p className="mt-1 text-sm font-medium text-ocean dark:text-blue-400">{m.role}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-fd-muted-foreground">{m.summary}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
                    {m.links.map((l) => (
                      <a key={l.href} href={l.href} className="text-fd-muted-foreground hover:text-fd-foreground">
                        {l.label}
                      </a>
                    ))}
                    <Link href={`/team/${m.slug}`} className="ml-auto inline-flex items-center gap-1 font-medium text-ocean dark:text-blue-400">
                      Read my story <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section className="border-t border-fd-border pt-14">
            <h2 className="font-display text-3xl font-light tracking-tight text-fd-foreground">Contributors</h2>
            <p className="mt-3 max-w-2xl text-fd-muted-foreground">
              Vex is shaped by everyone who files issues, writes docs and sends patches. Every contribution, large or small, is
              welcome.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`${langRepo}/blob/main/CONTRIBUTING.md`} className="rounded-lg bg-ocean px-4 py-2 text-sm font-medium text-white hover:bg-deep">
                Become a contributor
              </a>
              <a href={`${langRepo}/graphs/contributors`} className="rounded-lg border border-fd-border px-4 py-2 text-sm font-medium text-fd-foreground hover:bg-fd-muted">
                See all contributors
              </a>
            </div>
          </section>
          <section className="border-t border-fd-border pt-14">
            <h2 className="font-display text-3xl font-light tracking-tight text-fd-foreground">Get in touch</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
              {contacts.map((c) => (
                <li key={c.email} className="rounded-xl border border-fd-border p-5">
                  <p className="text-sm font-semibold text-fd-foreground">{c.label}</p>
                  <a href={`mailto:${c.email}`} className="mt-1 inline-flex items-center gap-2 text-sm text-ocean dark:text-blue-400">
                    <Mail className="size-4" /> {c.email}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
