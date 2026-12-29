// Palette claire : "as const" fige les valeurs.
export const lightColors = {
  primary: '#E8590C',
  primaryDark: '#C2410C',
  primarySoft: '#FFE8D9',
  secondary: '#2F9E44',
  background: '#FFF8F1',
  surface: '#FFFFFF',
  text: '#1F1A17',
  muted: '#7A6F67',
  border: '#EADFD6',
  danger: '#D6336C',
  success: '#2F9E44',
  warning: '#F59F00',
  white: '#FFFFFF',
  black: '#000000',
} as const;

// Type d'une palette : mêmes clés que lightColors, valeurs string.
export type Palette = { [K in keyof typeof lightColors]: string };

// Palette sombre : TypeScript vérifie qu'aucune couleur ne manque.
export const darkColors: Palette = {
  primary: '#FF8A3D',
  primaryDark: '#E8590C',
  primarySoft: '#3B2414',
  secondary: '#51CF66',
  background: '#151210',
  surface: '#221D1A',
  text: '#F5EFEA',
  muted: '#A89D94',
  border: '#3A322C',
  danger: '#F06595',
  success: '#51CF66',
  warning: '#FCC419',
  white: '#FFFFFF',
  black: '#000000',
};

// Union 'primary' | 'secondary' | ... déduite automatiquement.
export type ColorName = keyof Palette;
