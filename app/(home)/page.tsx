import type { Metadata } from 'next';
import { pageMetadata, siteDescription, siteUrl } from '@/lib/metadata';
import { langRepo } from '@/lib/shared';
import { JsonLd } from '@/components/json-ld';
import { Hero } from '@/components/home/hero';
import { Pillars } from '@/components/home/pillars';
import { Glance } from '@/components/home/glance';
import { Performance } from '@/components/home/performance';
import { Interop } from '@/components/home/interop';
import { Devices } from '@/components/home/devices';
import { Platforms } from '@/components/home/platforms';
import { VexUi } from '@/components/home/vex-ui';
import { Pipeline } from '@/components/home/pipeline';
import { RoadmapSummary } from '@/components/home/roadmap-summary';
import { Closing } from '@/components/home/closing';
import { Footer } from '@/components/home/footer';

export const metadata: Metadata = pageMetadata({ description: siteDescription, path: '/' });

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: 'Vex', url: siteUrl, description: siteDescription },
    { '@type': 'ComputerLanguage', name: 'Vex', url: siteUrl, description: siteDescription, sameAs: langRepo },
    {
      '@type': 'SoftwareSourceCode',
      name: 'Vex',
      description: 'The Vex compiler, standard library and tools.',
      codeRepository: langRepo,
      programmingLanguage: 'Vex',
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <main>
        <Hero />
        <Pillars />
        <Glance />
        <Performance />
        <Platforms />
        <VexUi />
        <Interop />
        <Devices />
        <Pipeline />
        <RoadmapSummary />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
