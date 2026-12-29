import type { Ingredient } from '@/types';

// Règle de trois : quantité pour "to" personnes à partir d'une recette pour "from" personnes.
// Arrondi à 2 décimales maximum (ex. 200 g pour 2 -> 300 g pour 3).
export function scaleQuantity(quantity: number, from: number, to: number): number {
  if (from <= 0 || to <= 0) {
    return quantity;
  }
  return Math.round(((quantity * to) / from) * 100) / 100;
}

export function scaleIngredients(
  ingredients: readonly Ingredient[],
  from: number,
  to: number,
): Ingredient[] {
  return ingredients.map((ingredient) => ({
    ...ingredient,
    quantity: scaleQuantity(ingredient.quantity, from, to),
  }));
}

// Affichage : "1.5" -> "1,5".
export const formatQuantity = (quantity: number): string =>
  String(quantity).replace('.', ',');
