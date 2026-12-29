import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { Recipe } from '@/types';
import { useCurrentUserId } from './useAuthStore';
import { requireUserId } from './session';
import { zustandStorage } from './storage';

type RecipeId = Recipe['id'];

type FavoritesState = {
  // Favoris séparés par utilisateur : byUser[userId] = identifiants de recettes.
  byUser: Record<string, readonly RecipeId[]>;
};

type FavoritesActions = {
  toggle: (recipeId: RecipeId) => void;
  removeUserData: (userId: string) => void;
};

const EMPTY_IDS: readonly RecipeId[] = [];

export const useFavoritesStore = create<FavoritesState & FavoritesActions>()(
  persist(
    (set) => ({
      byUser: {},

      toggle: (recipeId) => {
        const userId = requireUserId();
        set((state) => {
          const ids = state.byUser[userId] ?? EMPTY_IDS;
          const next = ids.includes(recipeId)
            ? ids.filter((id) => id !== recipeId)
            : [...ids, recipeId];
          return { byUser: { ...state.byUser, [userId]: next } };
        });
      },

      removeUserData: (userId) =>
        set((state) => {
          const others = { ...state.byUser };
          delete others[userId];
          return { byUser: others };
        }),
    }),
    {
      name: 'favorites',
      storage: createJSONStorage(() => zustandStorage),
      partialize: (state) => ({ byUser: state.byUser }),
      version: 1,
    },
  ),
);

/* ---------- Sélecteurs réutilisables ---------- */

export const useFavoriteIds = (): readonly RecipeId[] => {
  const userId = useCurrentUserId();
  return useFavoritesStore((state) =>
    userId === null ? EMPTY_IDS : (state.byUser[userId] ?? EMPTY_IDS),
  );
};

// Le composant n'est rendu à nouveau que si CE booléen change.
export const useIsFavorite = (recipeId: RecipeId): boolean => {
  const userId = useCurrentUserId();
  return useFavoritesStore((state) =>
    userId === null ? false : (state.byUser[userId] ?? EMPTY_IDS).includes(recipeId),
  );
};

// Valeur dérivée : nombre de favoris (statistiques du profil).
export const useFavoritesCount = (): number => {
  const userId = useCurrentUserId();
  return useFavoritesStore((state) =>
    userId === null ? 0 : (state.byUser[userId] ?? EMPTY_IDS).length,
  );
};

export const useToggleFavorite = () => useFavoritesStore((state) => state.toggle);
