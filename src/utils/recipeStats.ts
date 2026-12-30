import type { Category, Recipe } from '@/types';
import { isCategory } from './guards';

export type CategoryCounts = Record<Category, number>;
export type CategoryStat = { category: Category; count: number };

// reduce : transforme la liste de recettes en compteurs { entree: 0, plat: 2, ... }.
export const countByCategory = (recipes: readonly Recipe[]): CategoryCounts =>
  recipes.reduce<CategoryCounts>(
    (counts, recipe) => ({ ...counts, [recipe.category]: counts[recipe.category] + 1 }),
    { entree: 0, plat: 0, dessert: 0, 'petit-dejeuner': 0, snack: 0 },
  );

// Object.entries : objet -> tableau de paires [clé, valeur], qu'on peut filtrer, trier et afficher.
// Les clés sont typées string : la garde isCategory leur redonne le type Category, sans "as".
export const toCategoryStats = (counts: CategoryCounts): CategoryStat[] =>
  Object.entries(counts)
    .flatMap(([category, count]) => (isCategory(category) && count > 0 ? [{ category, count }] : []))
    .sort((a, b) => b.count - a.count);
