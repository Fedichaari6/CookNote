import rawRecipes from '../../assets/data/recipes.json';
import type { Category, Recipe } from '@/types';
import { useSettingsStore } from '@/store/useSettingsStore';
import { delay } from '@/utils/delay';
import { parseRecipes } from '@/utils/guards';
import { CATEGORIES } from '@/utils/recipeMeta';
import { countByCategory, type CategoryCounts } from '@/utils/recipeStats';
import { normalizeText } from '@/utils/text';
import { RecipeNotFoundError, SimulatedError } from './errors';

// Le JSON est validé une seule fois, au chargement du module, par la garde isRecipe.
const catalog: readonly Recipe[] = parseRecipes(rawRecipes);

let requestCount = 0;

// Simule une vraie source de données : délai de 300 à 800 ms,
// et en mode « Simuler des erreurs », une requête sur 3 échoue.
async function simulateRequest<T>(produce: () => T): Promise<T> {
  await delay(300 + Math.floor(Math.random() * 501));
  requestCount += 1;
  // getState() : lecture du store en dehors d'un composant.
  if (useSettingsStore.getState().simulateErrors && requestCount % 3 === 0) {
    throw new SimulatedError();
  }
  return produce();
}

// Seul point d'accès au catalogue : les écrans n'importent jamais le JSON.
export const recipeRepository = {
  getAll(): Promise<Recipe[]> {
    return simulateRequest(() => [...catalog]);
  },

  getById(id: string): Promise<Recipe> {
    return simulateRequest(() => {
      const recipe = catalog.find((item) => item.id === id);
      if (recipe === undefined) {
        throw new RecipeNotFoundError(id);
      }
      return recipe;
    });
  },

  getByCategory(category: Category): Promise<Recipe[]> {
    return simulateRequest(() => catalog.filter((recipe) => recipe.category === category));
  },

  // Une requête par catégorie, toutes lancées EN PARALLÈLE : on attend la plus lente,
  // pas la somme des délais. Si une seule échoue, Promise.all échoue.
  async getCategoryCounts(): Promise<CategoryCounts> {
    const lists = await Promise.all(
      CATEGORIES.map((category) => recipeRepository.getByCategory(category)),
    );
    return countByCategory(lists.flat());
  },

  // Recherche dans le titre et dans les noms d'ingrédients (sans accents ni majuscules).
  search(text: string): Promise<Recipe[]> {
    const query = normalizeText(text);
    return simulateRequest(() =>
      query.length === 0
        ? [...catalog]
        : catalog.filter(
            (recipe) =>
              normalizeText(recipe.title).includes(query) ||
              recipe.ingredients.some((ingredient) =>
                normalizeText(ingredient.name).includes(query),
              ),
          ),
    );
  },

  // Recette au hasard, différente de la précédente si possible.
  getRandom(excludeId?: string): Promise<Recipe> {
    return simulateRequest(() => {
      const pool = catalog.filter((recipe) => recipe.id !== excludeId);
      const source = pool.length > 0 ? pool : catalog;
      const recipe = source[Math.floor(Math.random() * source.length)];
      if (recipe === undefined) {
        throw new RecipeNotFoundError('aléatoire');
      }
      return recipe;
    });
  },
};
