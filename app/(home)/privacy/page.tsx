import type { Metadata } from 'next';
import { Footer } from '@/components/home/footer';
import { PageHeader } from '@/components/pages/page-header';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Privacy',
  description: 'What vexlang.org measures, and what it never collects.',
  path: '/privacy',
});

const collected = [
  'Which pages are viewed.',
  'Which operating system tab is picked on the install page, and whether the install command is copied.',
  'Clicks on "Install" and "Get started" buttons, and clicks on links that leave this site.',
  'Docs search terms, with the number of results.',
  'Copies of code examples, and whether a Playground run succeeded.',
  'Standard request details sent by every browser: the page address, the referrer, browser, operating system and a country-level location.',
];

const notCollected = [
  'No cookies and no local storage. Nothing is saved on your device.',
  'No account, name, email address or other personal detail.',
  'Your IP address is not kept with events. It only feeds the daily anonymous hash described below.',
  'No session recordings, keystrokes, form contents or mouse tracking.',
  'The code you write in the Playground is never sent to analytics.',
  'No advertising and no data sold or shared with other companies.',
];

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 grid list-disc gap-2 pl-5 text-[15px] leading-relaxed text-fd-muted-foreground">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <main>
        <PageHeader eyebrow="Project" title="Privacy">
          Vex measures how the site is used, without tracking you. There is nothing to accept or decline.
        </PageHeader>
        <div className="mx-auto grid max-w-3xl gap-12 px-4 py-14 md:px-6">
          <section>
            <h2 className="font-display text-2xl text-fd-foreground">What is collected</h2>
            <List items={collected} />
          </section>
          <section>
            <h2 className="font-display text-2xl text-fd-foreground">What is not</h2>
            <List items={notCollected} />
          </section>
          <section>
            <h2 className="font-display text-2xl text-fd-foreground">Opting out</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-fd-muted-foreground">
              If your browser sends Do Not Track or Global Privacy Control, the analytics code is not loaded at all and nothing is
              recorded. Blocking requests to <code className="font-mono text-[0.9em]">eu.i.posthog.com</code> works too.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-fd-foreground">Who runs it</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-fd-muted-foreground">
              Measurement uses PostHog Cloud in the EU, in cookieless mode. A visitor is counted with a hash that PostHog computes on
              its servers and rotates daily, so a person cannot be followed from one day to the next.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
