import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/useAuthStore';

// Ce dont on a besoin de l'API persist de chaque store.
type PersistedStore = {
  persist: {
    hasHydrated: () => boolean;
    onFinishHydration: (listener: () => void) => () => void;
  };
};

// Les autres stores seront ajoutés ici au fil des parties.
const STORES: readonly PersistedStore[] = [
  useAuthStore,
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
