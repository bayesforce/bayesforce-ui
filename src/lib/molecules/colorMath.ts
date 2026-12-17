export type RGB = { r: number; g: number; b: number };
export type HSL = { h: number; s: number; l: number };
export type HSV = { h: number; s: number; v: number };

const clamp = (value: number, max: number) => Math.min(max, Math.max(0, value));
const byte = (value: number) => Math.round(clamp(value, 255));

export function normalizeHex(input: string): string | undefined {
  const match = /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(input.trim());
  if (!match) return;
  const digits = match[1].length === 3 ? [...match[1]].map((digit) => digit + digit).join('') : match[1];
  return `#${digits.toUpperCase()}`;
}

export function rgbToHex({ r, g, b }: RGB): string {
  return `#${[r, g, b].map((value) => byte(value).toString(16).padStart(2, '0')).join('')}`.toUpperCase();
}

export function hexToRgb(hex: string): RGB {
  const digits = normalizeHex(hex)?.slice(1) ?? '000000';
  return { r: parseInt(digits.slice(0, 2), 16), g: parseInt(digits.slice(2, 4), 16), b: parseInt(digits.slice(4, 6), 16) };
}

export function rgbToHsl({ r, g, b }: RGB): HSL {
  const [red, green, blue] = [r, g, b].map((value) => clamp(value, 255) / 255);
  const highest = Math.max(red, green, blue);
  const lowest = Math.min(red, green, blue);
  const delta = highest - lowest;
  const l = (highest + lowest) / 2;
  let h = 0;
  if (delta) {
    if (highest === red) h = ((green - blue) / delta) % 6;
    else if (highest === green) h = (blue - red) / delta + 2;
    else h = (red - green) / delta + 4;
    h = (h * 60 + 360) % 360;
  }
  return { h: Math.round(h), s: Math.round(delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1)) * 100), l: Math.round(l * 100) };
}

export function hslToHex({ h, s, l }: HSL): string {
  const hue = ((h % 360) + 360) % 360;
  const saturation = clamp(s, 100) / 100;
  const lightness = clamp(l, 100) / 100;
  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const secondary = chroma * (1 - Math.abs((hue / 60) % 2 - 1));
  const offset = lightness - chroma / 2;
  const sectors: [number, number, number][] = [[chroma, secondary, 0], [secondary, chroma, 0], [0, chroma, secondary], [0, secondary, chroma], [secondary, 0, chroma], [chroma, 0, secondary]];
  const [red, green, blue] = sectors[Math.floor(hue / 60)];
  return rgbToHex({ r: (red + offset) * 255, g: (green + offset) * 255, b: (blue + offset) * 255 });
}

export function rgbToHsv({ r, g, b }: RGB): HSV {
  const [red, green, blue] = [r, g, b].map((value) => clamp(value, 255) / 255);
  const highest = Math.max(red, green, blue);
  const lowest = Math.min(red, green, blue);
  const delta = highest - lowest;
  let h = 0;
  if (delta) {
    if (highest === red) h = ((green - blue) / delta) % 6;
    else if (highest === green) h = (blue - red) / delta + 2;
    else h = (red - green) / delta + 4;
    h = (h * 60 + 360) % 360;
  }
  return { h, s: highest === 0 ? 0 : delta / highest, v: highest };
}

export function hsvToHex({ h, s, v }: HSV): string {
  const hue = ((h % 360) + 360) % 360;
  const chroma = clamp(v, 1) * clamp(s, 1);
  const secondary = chroma * (1 - Math.abs((hue / 60) % 2 - 1));
  const offset = clamp(v, 1) - chroma;
  const sectors: [number, number, number][] = [[chroma, secondary, 0], [secondary, chroma, 0], [0, chroma, secondary], [0, secondary, chroma], [secondary, 0, chroma], [chroma, 0, secondary]];
  const [red, green, blue] = sectors[Math.floor(hue / 60)];
  return rgbToHex({ r: (red + offset) * 255, g: (green + offset) * 255, b: (blue + offset) * 255 });
}

export function formatColor(hex: string, format: 'hex' | 'rgb' | 'hsl'): string {
  if (format === 'hex') return normalizeHex(hex) ?? '#000000';
  if (format === 'rgb') { const { r, g, b } = hexToRgb(hex); return `rgb(${r}, ${g}, ${b})`; }
  const { h, s, l } = rgbToHsl(hexToRgb(hex));
  return `hsl(${h}, ${s}%, ${l}%)`;
}

export function parseColor(text: string): string | undefined {
  const hex = normalizeHex(text);
  if (hex) return hex;
  const rgb = /^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/i.exec(text.trim());
  if (rgb && rgb.slice(1).every((part) => Number(part) <= 255)) return rgbToHex({ r: Number(rgb[1]), g: Number(rgb[2]), b: Number(rgb[3]) });
  const hsl = /^hsl\(\s*(\d{1,3})\s*,\s*(\d{1,3})%\s*,\s*(\d{1,3})%\s*\)$/i.exec(text.trim());
  if (hsl && Number(hsl[1]) <= 360 && Number(hsl[2]) <= 100 && Number(hsl[3]) <= 100) return hslToHex({ h: Number(hsl[1]), s: Number(hsl[2]), l: Number(hsl[3]) });
}
