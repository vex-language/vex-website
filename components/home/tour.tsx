import { tokenize } from './tokens';
import { tourSamples } from './tour-samples';
import { TourTabs } from './tour-tabs';

/// A tour of Vex in short, real programs.
export async function Tour() {
  const samples = await Promise.all(tourSamples.map(async (s) => ({ ...s, lines: await tokenize(s.code) })));
  return (
    <section className="border-b border-fd-border">
      <div className="mx-auto max-w-[1120px] px-5 py-16 md:px-8 md:py-24">
        <h2 className="mb-8 font-display text-[32px] leading-tight font-light tracking-[-0.02em] text-fd-foreground md:mb-12 md:text-[40px]">A quick tour</h2>
        <TourTabs samples={samples} />
      </div>
    </section>
  );
}
