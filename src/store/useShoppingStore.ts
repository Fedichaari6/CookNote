import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { useShallow } from 'zustand/react/shallow';
import type { Recipe, ShoppingItem } from '@/types';
import { createId } from '@/utils/id';
import { scaleIngredients } from '@/utils/scaleQuantity';
import { normalizeText } from '@/utils/text';
import { useCurrentUserId } from './useAuthStore';
import { requireUserId } from './session';
import { zustandStorage } from './storage';

type ShoppingState = {
  // Liste de courses séparée par utilisateur.
  byUser: Record<string, ShoppingItem[]>;
};

type ShoppingActions = {
  // Ajoute les ingrédients d'une recette, recalculés pour "servings" personnes.
  addFromRecipe: (recipe: Recipe, servings: number) => void;
  toggleItem: (itemId: string) => void;
  removeChecked: () => void;
  clearAll: () => void;
  removeUserData: (userId: string) => void;
};

const EMPTY_ITEMS: ShoppingItem[] = [];

const sameIngredient = (item: ShoppingItem, recipeId: string, name: string, unit: string) =>
  item.recipeId === recipeId &&
  normalizeText(item.name) === normalizeText(name) &&
  normalizeText(item.unit) === normalizeText(unit);

// Bonus : un ingrédient déjà présent pour la même recette est fusionné (quantités additionnées).
export function mergeIngredients(
  items: readonly ShoppingItem[],
  recipe: Recipe,
  servings: number,
): ShoppingItem[] {
  const result = [...items];
  for (const ingredient of scaleIngredients(recipe.ingredients, recipe.servings, servings)) {
    const index = result.findIndex((item) =>
      sameIngredient(item, recipe.id, ingredient.name, ingredient.unit),
    );
    const existing = index >= 0 ? result[index] : undefined;
    if (existing !== undefined) {
      result[index] = {
        ...existing,
        quantity: Math.round((existing.quantity + ingredient.quantity) * 100) / 100,
        checked: false,
      };
    } else {
      result.push({
        id: createId('s'),
        recipeId: recipe.id,
        recipeTitle: recipe.title,
        name: ingredient.name,
        quantity: ingredient.quantity,
        unit: ingredient.unit,
        checked: false,
      });
    }
  }
  return result;
}

export const useShoppingStore = create<ShoppingState & ShoppingActions>()(
  persist(
    (set) => {
      // Applique une transformation à la liste de l'utilisateur connecté.
      const updateMine = (update: (items: ShoppingItem[]) => ShoppingItem[]) => {
        const userId = requireUserId();
        set((state) => ({
          byUser: { ...state.byUser, [userId]: update(state.byUser[userId] ?? EMPTY_ITEMS) },
        }));
      };

      return {
        byUser: {},
        addFromRecipe: (recipe, servings) =>
          updateMine((items) => mergeIngredients(items, recipe, servings)),
        toggleItem: (itemId) =>
          updateMine((items) =>
            items.map((item) => (item.id === itemId ? { ...item, checked: !item.checked } : item)),
          ),
        removeChecked: () => updateMine((items) => items.filter((item) => !item.checked)),
        clearAll: () => updateMine(() => []),
        removeUserData: (userId) =>
          set((state) => {
            const others = { ...state.byUser };
            delete others[userId];
            return { byUser: others };
          }),
      };
    },
    {
      name: 'shopping',
      storage: createJSONStorage(() => zustandStorage),
      partialize: (state) => ({ byUser: state.byUser }),
      version: 1,
    },
  ),
);

/* ---------- Sélecteurs réutilisables ---------- */

export const useShoppingItems = (): ShoppingItem[] => {
  const userId = useCurrentUserId();
  return useShoppingStore((state) =>
    userId === null ? EMPTY_ITEMS : (state.byUser[userId] ?? EMPTY_ITEMS),
  );
};

// Valeur dérivée : "x / y articles achetés".
// useShallow : l'objet { bought, total } est recréé à chaque lecture, mais le composant
// n'est rendu à nouveau que si bought ou total change réellement.
export const useShoppingProgress = (): { bought: number; total: number } => {
  const userId = useCurrentUserId();
  return useShoppingStore(
    useShallow((state) => {
      const items = userId === null ? EMPTY_ITEMS : (state.byUser[userId] ?? EMPTY_ITEMS);
      return {
        bought: items.filter((item) => item.checked).length,
        total: items.length,
      };
    }),
  );
};

export const useShoppingActions = () =>
  useShoppingStore(
    useShallow((state) => ({
      addFromRecipe: state.addFromRecipe,
      toggleItem: state.toggleItem,
      removeChecked: state.removeChecked,
      clearAll: state.clearAll,
    })),
  );

export type ShoppingSection = { title: string; recipeId: string; data: ShoppingItem[] };

// Regroupe les articles par recette pour la SectionList.
export function groupByRecipe(items: readonly ShoppingItem[]): ShoppingSection[] {
  const sections = new Map<string, ShoppingSection>();
  for (const item of items) {
    const section = sections.get(item.recipeId);
    if (section === undefined) {
      sections.set(item.recipeId, { title: item.recipeTitle, recipeId: item.recipeId, data: [item] });
    } else {
      section.data.push(item);
    }
  }
  return [...sections.values()];
}
