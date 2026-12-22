import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';
import { pageMetadata } from '@/lib/metadata';
import { langRepo } from '@/lib/shared';
import { contacts, team, type Member, type Status } from '@/lib/team';
import { PageHeader } from '@/components/pages/page-header';
import { Footer } from '@/components/home/footer';

export const metadata: Metadata = pageMetadata({
  title: 'Team',
  description: 'The people who build and maintain the Vex language, and how to reach them.',
  path: '/team',
});

const sections: { status: Status; title: string; about: string }[] = [
  { status: 'lead', title: 'Lead maintainer', about: "Has the final say on design, releases and the project's direction." },
  { status: 'maintainer', title: 'Maintainers', about: 'Core contributors trusted with the project. They merge changes in their area.' },
  { status: 'core', title: 'Core contributors', about: 'Contributors who look after an area of the project.' },
  { status: 'emeritus', title: 'Emeritus', about: 'People who have stepped back, still thanked for their work.' },
];

const steps: { title: string; body: string; criteria?: ReactNode[] }[] = [
  {
    title: 'Contributor',
    body: 'Anyone who contributes: code, docs, reviews, bug reports, answers. Issues, pull requests, reviews and design discussions are open to everyone.',
  },
  {
    title: 'Core contributor',
    body: 'By invitation, for merged work (about five or more merged pull requests, at least one of them more than a small fix) and care in one area: you have fixed bugs, reviewed changes or answered issues there, and you know it well. Core contributors get triage access and a place on this page.',
    criteria: [
      <>
        Your changes come with tests and follow{' '}
        <a href={`${langRepo}/blob/main/CONTRIBUTING.md`} className="text-ocean hover:underline dark:text-blue-400">
          CONTRIBUTING.md
        </a>
        .
      </>,
      <>
        You work with others in line with the{' '}
        <a href={`${langRepo}/blob/main/CODE_OF_CONDUCT.md`} className="text-ocean hover:underline dark:text-blue-400">
          code of conduct
        </a>
        .
      </>,
    ],
  },
  {
    title: 'Maintainer',
    body: "By invitation, for core contributors who have looked after their area for at least three months, reviewed others' work well and shown good judgment on design. Maintainers get write access and merge in their area.",
  },
];

/// A team member's card: photo, name, role, area and links.
function MemberCard({ member: m }: { member: Member }) {
  return (
    <article className="flex flex-col rounded-xl border border-fd-border p-6">
      <img src={m.avatar} alt={m.name} width={96} height={96} className="size-24 rounded-full border border-fd-border object-cover" />
      <h3 className="mt-5 text-lg font-semibold text-fd-foreground">{m.name}</h3>
      <p className="font-mono text-sm text-fd-muted-foreground">@{m.handle}</p>
      <p className="mt-1 text-sm font-medium text-ocean dark:text-blue-400">{m.role}</p>
      {m.area && <p className="mt-1 text-sm text-fd-muted-foreground">Area: {m.area}</p>}
      {m.summary && <p className="mt-3 flex-1 text-sm leading-relaxed text-fd-muted-foreground">{m.summary}</p>}
      <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
        {m.links.map((l) => (
          <a key={l.href} href={l.href} className="text-fd-muted-foreground hover:text-fd-foreground">
            {l.label}
          </a>
        ))}
        {m.story && (
          <Link href={m.story} className="ml-auto inline-flex items-center gap-1 font-medium text-ocean dark:text-blue-400">
            Read my story <ArrowRight className="size-4" />
          </Link>
        )}
      </div>
    </article>
  );
}

export default function TeamPage() {
  return (
    <>
      <main>
        <PageHeader eyebrow="Project" title="The people behind Vex">
          Vex is a modern compiled language: readable code, native binaries.
        </PageHeader>
        <div className="mx-auto grid max-w-6xl gap-16 px-4 py-14 md:px-6">
          {sections.map((section, i) => {
            const members = team.filter((m) => m.status === section.status);
            if (!members.length && section.status !== 'core') return null;
            return (
              <section key={section.status} className={i ? 'border-t border-fd-border pt-14' : undefined}>
                <h2 className="font-display text-3xl font-light tracking-tight text-fd-foreground">{section.title}</h2>
                <p className="mt-3 mb-6 max-w-2xl text-fd-muted-foreground">{section.about}</p>
                {members.length ? (
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {members.map((m) => (
                      <MemberCard key={m.slug} member={m} />
                    ))}
                  </div>
                ) : (
                  <p className="rounded-xl border border-dashed border-fd-border p-6 text-sm text-fd-muted-foreground">
                    No one yet: be the first. See how to join below.
                  </p>
                )}
              </section>
            );
          })}
          <section className="border-t border-fd-border pt-14">
            <h2 className="font-display text-3xl font-light tracking-tight text-fd-foreground">Join the team</h2>
            <p className="mt-3 max-w-2xl text-fd-muted-foreground">
              Anyone can contribute, and anyone who contributes well and keeps contributing can join the team. There&apos;s no
              application form: the team notices good work and invites you.
            </p>
            <ol className="mt-6 grid gap-6 md:grid-cols-3">
              {steps.map((step, i) => (
                <li key={step.title} className="rounded-xl border border-fd-border p-6">
                  <p className="text-[13px] font-semibold tracking-[0.12em] text-ocean uppercase dark:text-blue-400">Step {i + 1}</p>
                  <h3 className="mt-2 text-lg font-semibold text-fd-foreground">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-fd-muted-foreground">{step.body}</p>
                  {step.criteria && (
                    <ul className="mt-3 grid list-disc gap-1 pl-5 text-sm leading-relaxed text-fd-muted-foreground">
                      {step.criteria.map((c, j) => (
                        <li key={j}>{c}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`${langRepo}/issues?q=${encodeURIComponent('label:"good first issue"')}`} className="rounded-lg bg-ocean px-4 py-2 text-sm font-medium text-white hover:bg-deep">
                Find a good first issue
              </a>
              <a href={`${langRepo}/blob/main/CONTRIBUTING.md`} className="rounded-lg border border-fd-border px-4 py-2 text-sm font-medium text-fd-foreground hover:bg-fd-muted">
                Read CONTRIBUTING.md
              </a>
              <a href={`${langRepo}/blob/main/GOVERNANCE.md`} className="rounded-lg border border-fd-border px-4 py-2 text-sm font-medium text-fd-foreground hover:bg-fd-muted">
                Read GOVERNANCE.md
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
