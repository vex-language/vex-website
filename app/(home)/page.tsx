import type { Metadata } from 'next';
import { pageMetadata, siteDescription, siteUrl } from '@/lib/metadata';
import { langRepo } from '@/lib/shared';
import { JsonLd } from '@/components/json-ld';
import { Hero } from '@/components/home/hero';
import { Pillars } from '@/components/home/pillars';
import { UseCases } from '@/components/home/use-cases';
import { Toolchain } from '@/components/home/toolchain';
import { Platforms } from '@/components/home/platforms';
import { GetStarted } from '@/components/home/get-started';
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
        <UseCases />
        <Toolchain />
        <Platforms />
        <GetStarted />
      </main>
      <Footer />
    </>
  );
}
