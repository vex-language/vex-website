import { codeToTokens } from 'shiki';
import vexGrammar from '@/lib/vex/vex.tmLanguage.json';
import vexTheme from '@/lib/vex/theme.json';
import vexLightTheme from '@/lib/vex/theme-light.json';

/// Returns the lines of Vex [code] as runs of text with their colours in the light and dark code themes.
export async function tokenize(code: string) {
  const { tokens } = await codeToTokens(code, {
    lang: vexGrammar as never,
    themes: { light: vexLightTheme as never, dark: vexTheme as never },
    defaultColor: false,
  });
  return tokens.map((line) =>
    line.map((t) => {
      const style = (t.htmlStyle ?? {}) as Record<string, string>;
      return { text: t.content, light: style['--shiki-light'], dark: style['--shiki-dark'] };
    }),
  );
}
