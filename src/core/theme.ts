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
export type Palette = Partial<typeof defaultPalette> & {stylebook?:string;series1?:string;series2?:string;series3?:string;
  canvas?:string;foreground?:string;surface?:string;overlayAccent?:string};

export function blend(a:string,b:string,amount:number){
  return '#'+[1,3,5].map(i=>{
    const x=parseInt(a.slice(i,i+2),16),y=parseInt(b.slice(i,i+2),16);
    return Math.round(x+(y-x)*amount).toString(16).padStart(2,'0');
  }).join('');
}

export function paperAccentFor(accent:string) {
  if (!/^#[\da-f]{6}$/i.test(accent) || accent.toLowerCase()===defaultPalette.accent.toLowerCase())
    return defaultPalette.paperAccent;
  return blend(accent, defaultPalette.bg, .60);
}

// Each Frame owns its variables, including during overlapping transitions.
export function themeVars(palette: Palette) {
  const colors = { ...defaultPalette, ...palette };
  if (palette.accent && !palette.paperAccent) colors.paperAccent = paperAccentFor(palette.accent);
  return Object.fromEntries(
    Object.entries(colors)
      .filter(([, value]) => typeof value === 'string')
      .map(([key, value]) => [`--mb-${key}`, value]),
  );
}
const token = (k: keyof typeof defaultPalette) => `var(--mb-${k}, ${defaultPalette[k]})`;
export const S = {
  overlayAccent: `var(--mb-overlayAccent, ${token('accent')})`,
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
