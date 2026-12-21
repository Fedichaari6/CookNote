import type { Recipe } from './recipe';

export interface ShoppingItem {
  readonly id: string;
  recipeId: Recipe['id'];
  recipeTitle: string;
  name: string;
  quantity: number;
  unit: string;
  checked: boolean;
}
