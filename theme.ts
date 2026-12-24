import terminal from './terminal-green.json';

export const defaultPalette = {
  ...terminal,
  onAccent: terminal.bg,
  onPaper: '#182311',
  paperAccent: '#3E6100',
  windowBody: '#212820',
  windowBar: '#182015',
  body: '"PingFang SC", "Noto Sans CJK SC", sans-serif',
  mono: 'Menlo, monospace',
};
export type Palette = Partial<typeof defaultPalette>;

// Each Frame owns its variables, including during overlapping transitions.
export function themeVars(palette: Palette) {
  const colors = { ...defaultPalette, ...palette };
  return Object.fromEntries(
    Object.entries(colors)
      .filter(([, value]) => typeof value === 'string')
      .map(([key, value]) => [`--mb-${key}`, value]),
  );
}
const token = (k: keyof typeof defaultPalette) => `var(--mb-${k}, ${defaultPalette[k]})`;
export const S = {
  bg: token('bg'),
  ink: token('ink'),
  dark: token('bar'),
  line: token('second'),
  windowBody: token('windowBody'),
  windowBar: token('windowBar'),
  muted: token('muted'),
  accent: token('accent'),
  onAccent: token('onAccent'),
  onPaper: token('onPaper'),
  paperAccent: token('paperAccent'),
  body: token('body'),
  mono: token('mono'),
  radius: 24,
  shadow: '0 16px 25px #0002',
  capsuleShadow: '30px 22px 25px #0005',
  windowShadow: '-25px 6px 35px #0003',
};
