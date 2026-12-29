import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useMMKVString } from 'react-native-mmkv';
import { storage, themeKeyFor } from '@/store/storage';
import { darkColors, lightColors, type Palette } from './colors';

export type ThemeMode = 'light' | 'dark';

type ThemeContextValue = {
  mode: ThemeMode;
  isDark: boolean;
  colors: Palette;
  toggleTheme: () => void;
};

export const ThemeContext = createContext<ThemeContextValue | null>(null);

type ThemeProviderProps = {
  children: ReactNode;
  // Le thème est enregistré par utilisateur : deux comptes ne partagent rien.
  userId?: string | null;
};

export function ThemeProvider({ children, userId = null }: ThemeProviderProps) {
  // Hook réactif de MMKV : la valeur est relue et sauvegardée automatiquement.
  const [storedMode, setStoredMode] = useMMKVString(themeKeyFor(userId), storage);
  const mode: ThemeMode = storedMode === 'dark' ? 'dark' : 'light';

  // useMemo : la valeur du contexte n'est recréée que si le mode change.
  const value = useMemo<ThemeContextValue>(
    () => ({
      mode,
      isDark: mode === 'dark',
      colors: mode === 'dark' ? darkColors : lightColors,
      toggleTheme: () => setStoredMode(mode === 'dark' ? 'light' : 'dark'),
    }),
    [mode, setStoredMode],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (ctx === null) {
    throw new Error('useTheme doit être utilisé dans ThemeProvider');
  }
  return ctx;
}
