import { createMMKV } from 'react-native-mmkv';
import type { StateStorage } from 'zustand/middleware';

// Instance MMKV unique de l'application (stockage clé-valeur synchrone, C++ via JSI).
export const storage = createMMKV({ id: 'cooknote-storage' });

// Adaptateur attendu par le middleware persist de Zustand.
// getItem doit renvoyer null (et non undefined) si la clé n'existe pas.
export const zustandStorage: StateStorage = {
  getItem: (name) => storage.getString(name) ?? null,
  setItem: (name, value) => {
    storage.set(name, value);
  },
  removeItem: (name) => {
    storage.remove(name);
  },
};

// Clé MMKV du thème d'un utilisateur ("guest" avant la connexion).
export const themeKeyFor = (userId: string | null | undefined): string =>
  `theme.${userId ?? 'guest'}`;
