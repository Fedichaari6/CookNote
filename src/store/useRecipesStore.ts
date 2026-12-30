import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { Category, Recipe, RecipeInput, RecipeUpdate, Status } from '@/types';
import { getErrorMessage } from '@/repositories/errors';
import { recipeRepository } from '@/repositories/recipeRepository';
import { createId } from '@/utils/id';
import type { CategoryCounts } from '@/utils/recipeStats';
import { useCurrentUserId } from './useAuthStore';
import { requireUserId } from './session';
import { zustandStorage } from './storage';

// État d'une requête : statut + données + message d'erreur.
type Query<T> = { status: Status; data: T; error: string | null };

const idle = <T>(data: T): Query<T> => ({ status: 'idle', data, error: null });
const loading = <T>(data: T): Query<T> => ({ status: 'loading', data, error: null });
const success = <T>(data: T): Query<T> => ({ status: 'success', data, error: null });
const failure = <T>(data: T, error: unknown): Query<T> => ({
  status: 'error',
  data,
  error: getErrorMessage(error),
});

type RecipesState = {
  catalog: Query<Recipe[]>;
  recipeOfDay: Query<Recipe | null>;
  // Nombre de recettes du catalogue dans chaque catégorie (null tant que ce n'est pas chargé).
  categoryCounts: Query<CategoryCounts | null>;
  categoryRecipes: Query<Recipe[]> & { category: Category | null };
  searchResults: Query<Recipe[]> & { text: string };
  detail: Query<Recipe | null> & { id: string | null };
  // Recettes créées par chaque utilisateur (persistées dans MMKV).
  personalByUser: Record<string, Recipe[]>;
};

type RecipesActions = {
  loadCatalog: () => Promise<void>;
  loadRecipeOfDay: () => Promise<void>;
  loadCategoryCounts: () => Promise<void>;
  loadCategory: (category: Category) => Promise<void>;
  searchRecipes: (text: string) => Promise<void>;
  loadRecipe: (id: string) => Promise<void>;
  // Cherche d'abord dans les recettes de l'utilisateur, puis dans le catalogue.
  // Lève RecipeNotFoundError si l'identifiant n'existe pas.
  findRecipe: (id: string) => Promise<Recipe>;
  addRecipe: (input: RecipeInput) => Recipe;
  updateRecipe: (id: string, changes: RecipeUpdate) => void;
  deleteRecipe: (id: string) => void;
  removeUserData: (userId: string) => void;
};

// Compteurs pour ignorer les réponses arrivées trop tard (ex. recherche tapée vite).
let searchRequest = 0;
let detailRequest = 0;

const EMPTY_RECIPES: Recipe[] = [];

export const useRecipesStore = create<RecipesState & RecipesActions>()(
  persist(
    (set, get) => {
      const findPersonal = (id: string): Recipe | undefined => {
        const userId = requireUserId();
        return (get().personalByUser[userId] ?? EMPTY_RECIPES).find((recipe) => recipe.id === id);
      };

      return {
        catalog: idle(EMPTY_RECIPES),
        recipeOfDay: idle(null),
        categoryCounts: idle(null),
        categoryRecipes: { ...idle(EMPTY_RECIPES), category: null },
        searchResults: { ...idle(EMPTY_RECIPES), text: '' },
        detail: { ...idle(null), id: null },
        personalByUser: {},

        loadCatalog: async () => {
          set((state) => ({ catalog: loading(state.catalog.data) }));
          try {
            const recipes = await recipeRepository.getAll();
            set({ catalog: success(recipes) });
          } catch (error) {
            set((state) => ({ catalog: failure(state.catalog.data, error) }));
          }
        },

        loadRecipeOfDay: async () => {
          const currentId = get().recipeOfDay.data?.id;
          set((state) => ({ recipeOfDay: loading(state.recipeOfDay.data) }));
          try {
            const recipe = await recipeRepository.getRandom(currentId);
            set({ recipeOfDay: success(recipe) });
          } catch (error) {
            set((state) => ({ recipeOfDay: failure(state.recipeOfDay.data, error) }));
          }
        },

        loadCategoryCounts: async () => {
          set({ categoryCounts: loading(null) });
          try {
            const counts = await recipeRepository.getCategoryCounts();
            set({ categoryCounts: success(counts) });
          } catch (error) {
            set({ categoryCounts: failure(null, error) });
          }
        },

        loadCategory: async (category) => {
          set({ categoryRecipes: { ...loading(EMPTY_RECIPES), category } });
          try {
            const recipes = await recipeRepository.getByCategory(category);
            set({ categoryRecipes: { ...success(recipes), category } });
          } catch (error) {
            set({ categoryRecipes: { ...failure(EMPTY_RECIPES, error), category } });
          }
        },

        searchRecipes: async (text) => {
          const request = ++searchRequest;
          set((state) => ({ searchResults: { ...loading(state.searchResults.data), text } }));
          try {
            const recipes = await recipeRepository.search(text);
            if (request !== searchRequest) return; // une recherche plus récente est en cours
            set({ searchResults: { ...success(recipes), text } });
          } catch (error) {
            if (request !== searchRequest) return;
            set({ searchResults: { ...failure(EMPTY_RECIPES, error), text } });
          }
        },

        loadRecipe: async (id) => {
          const request = ++detailRequest;
          set({ detail: { ...loading(null), id } });
          try {
            const recipe = await get().findRecipe(id);
            if (request !== detailRequest) return;
            set({ detail: { ...success(recipe), id } });
          } catch (error) {
            if (request !== detailRequest) return;
            set({ detail: { ...failure(null, error), id } });
          }
        },

        findRecipe: async (id) => {
          const personal = findPersonal(id);
          if (personal !== undefined) {
            return personal;
          }
          return recipeRepository.getById(id);
        },

        addRecipe: (input) => {
          const userId = requireUserId();
          const recipe: Recipe = { ...input, id: createId('u'), authorId: userId };
          set((state) => ({
            personalByUser: {
              ...state.personalByUser,
              [userId]: [recipe, ...(state.personalByUser[userId] ?? EMPTY_RECIPES)],
            },
          }));
          return recipe;
        },

        updateRecipe: (id, changes) => {
          const userId = requireUserId();
          set((state) => {
            const updated = (state.personalByUser[userId] ?? EMPTY_RECIPES).map((recipe) =>
              recipe.id === id ? { ...recipe, ...changes } : recipe,
            );
            const current = state.detail.data;
            return {
              personalByUser: { ...state.personalByUser, [userId]: updated },
              // Si la recette modifiée est affichée, on met aussi le détail à jour.
              detail:
                current !== null && current.id === id
                  ? { ...state.detail, data: { ...current, ...changes } }
                  : state.detail,
            };
          });
        },

        deleteRecipe: (id) => {
          const userId = requireUserId();
          set((state) => ({
            personalByUser: {
              ...state.personalByUser,
              [userId]: (state.personalByUser[userId] ?? EMPTY_RECIPES).filter(
                (recipe) => recipe.id !== id,
              ),
            },
          }));
        },

        removeUserData: (userId) =>
          set((state) => {
            const others = { ...state.personalByUser };
            delete others[userId];
            return { personalByUser: others };
          }),
      };
    },
    {
      name: 'recipes',
      storage: createJSONStorage(() => zustandStorage),
      // Le catalogue vient du repository : seules les recettes personnelles sont sauvegardées.
      partialize: (state) => ({ personalByUser: state.personalByUser }),
      version: 1,
    },
  ),
);

/* ---------- Sélecteurs réutilisables ---------- */

// Recettes créées par l'utilisateur connecté.
export const useMyRecipes = (): Recipe[] => {
  const userId = useCurrentUserId();
  return useRecipesStore((state) =>
    userId === null ? EMPTY_RECIPES : (state.personalByUser[userId] ?? EMPTY_RECIPES),
  );
};

// Valeur dérivée : nombre de recettes créées.
export const useMyRecipesCount = (): number => useMyRecipes().length;
