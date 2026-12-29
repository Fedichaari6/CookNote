import type { Category, Difficulty, Ingredient, Recipe } from '@/types';
import { CATEGORIES, DIFFICULTIES } from './recipeMeta';

// Le JSON est vu comme "unknown" : on vérifie chaque champ avant de l'utiliser.
const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;

const isPositiveNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value > 0;

export const isCategory = (value: unknown): value is Category =>
  CATEGORIES.some((category) => category === value);

export const isDifficulty = (value: unknown): value is Difficulty =>
  DIFFICULTIES.some((difficulty) => difficulty === value);

export function isIngredient(value: unknown): value is Ingredient {
  return (
    isRecord(value) &&
    isNonEmptyString(value.name) &&
    isPositiveNumber(value.quantity) &&
    typeof value.unit === 'string'
  );
}

// Garde de type : si elle renvoie true, TypeScript sait que value est un Recipe.
export function isRecipe(value: unknown): value is Recipe {
  return (
    isRecord(value) &&
    isNonEmptyString(value.id) &&
    isNonEmptyString(value.title) &&
    isCategory(value.category) &&
    isDifficulty(value.difficulty) &&
    isPositiveNumber(value.durationMin) &&
    isPositiveNumber(value.servings) &&
    (value.image === null || typeof value.image === 'string') &&
    Array.isArray(value.ingredients) &&
    value.ingredients.length > 0 &&
    value.ingredients.every(isIngredient) &&
    Array.isArray(value.steps) &&
    value.steps.length > 0 &&
    value.steps.every(isNonEmptyString)
  );
}

// Valide tout le catalogue : les entrées invalides sont ignorées et signalées.
export function parseRecipes(data: unknown): Recipe[] {
  if (!Array.isArray(data)) {
    console.warn('[CookNote] recipes.json doit contenir un tableau.');
    return [];
  }
  const valid = data.filter(isRecipe);
  if (valid.length !== data.length) {
    console.warn(`[CookNote] ${data.length - valid.length} recette(s) invalide(s) ignorée(s).`);
  }
  return valid;
}
