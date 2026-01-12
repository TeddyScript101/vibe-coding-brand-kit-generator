export interface BrandColor {
  hex: string;
  rgb: [number, number, number];
  name: string;
}

export interface BrandPalette {
  primary: BrandColor;
  secondary: BrandColor;
  accent: BrandColor;
  background: BrandColor;
  surface: BrandColor;
  text: BrandColor;
}

export interface FontPair {
  id: string;
  heading: string;
  body: string;
  name: string;
}

export interface BrandState {
  logo: string | null;
  palette: BrandPalette;
  fonts: FontPair;
}

export const INITIAL_PALETTE: BrandPalette = {
  primary: { hex: '#3B82F6', rgb: [59, 130, 246], name: 'Primary' },
  secondary: { hex: '#10B981', rgb: [16, 185, 129], name: 'Secondary' },
  accent: { hex: '#F59E0B', rgb: [245, 158, 11], name: 'Accent' },
  background: { hex: '#FFFFFF', rgb: [255, 255, 255], name: 'Background' },
  surface: { hex: '#F3F4F6', rgb: [243, 244, 246], name: 'Surface' },
  text: { hex: '#111827', rgb: [17, 24, 39], name: 'Text' },
};

export const FONT_PAIRS: FontPair[] = [
  { id: 'modern', heading: 'Inter', body: 'Inter', name: 'Modern (Inter)' },
  { id: 'elegant', heading: 'Playfair Display', body: 'Lato', name: 'Elegant (Playfair/Lato)' },
  { id: 'tech', heading: 'Roboto', body: 'Open Sans', name: 'Tech (Roboto/Open Sans)' },
  { id: 'bold', heading: 'Oswald', body: 'Montserrat', name: 'Bold (Oswald/Montserrat)' },
];

export const INITIAL_STATE: BrandState = {
  logo: null,
  palette: INITIAL_PALETTE,
  fonts: FONT_PAIRS[0],
};
