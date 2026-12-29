import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { useFavoritesStore } from '@/store/useFavoritesStore';
import { useJournalStore } from '@/store/useJournalStore';
import { useRecipesStore } from '@/store/useRecipesStore';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useShoppingStore } from '@/store/useShoppingStore';

// Ce dont on a besoin de l'API persist de chaque store.
type PersistedStore = {
  persist: {
    hasHydrated: () => boolean;
    onFinishHydration: (listener: () => void) => () => void;
  };
};

const STORES: readonly PersistedStore[] = [
  useAuthStore,
  useSettingsStore,
  useRecipesStore,
  useFavoritesStore,
  useShoppingStore,
  useJournalStore,
];

const allHydrated = (): boolean => STORES.every((store) => store.persist.hasHydrated());

// true quand TOUS les stores ont été restaurés depuis MMKV.
export function useStoresHydrated(): boolean {
  const [hydrated, setHydrated] = useState(allHydrated);

  useEffect(() => {
    const unsubscribes = STORES.map((store) =>
      store.persist.onFinishHydration(() => setHydrated(allHydrated())),
    );
    // MMKV est synchrone : la restauration peut déjà être terminée.
    setHydrated(allHydrated());
    // Nettoyage : on se désabonne quand le composant est démonté.
    return () => unsubscribes.forEach((unsubscribe) => unsubscribe());
  }, []);

  return hydrated;
}
