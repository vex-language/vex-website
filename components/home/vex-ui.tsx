import { Reveal } from './reveal';
import { ArrowLink, Section } from './section';

/// The UI framework built on Vex, with a link to its site.
export function VexUi() {
  return (
    <Section
      eyebrow="Vex UI"
      title="Native apps with Vex"
      sub="Vex UI is a framework for iOS and Android apps with native widgets, written in plain Vex on the libraries Vex builds for phones. It is in development as a preview, with no release yet."
    >
      <Reveal>
        <ArrowLink href="https://ui.vexlang.org">Vex UI, the native UI framework for Vex</ArrowLink>
      </Reveal>
    </Section>
  );
}
