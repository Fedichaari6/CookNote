import type { Category, Recipe } from '../src/types';
import { countByCategory, toCategoryStats } from '../src/utils/recipeStats';

const recipe = (id: string, category: Category): Recipe => ({
  id,
  title: id,
  category,
  difficulty: 'facile',
  durationMin: 10,
  servings: 2,
  image: null,
  ingredients: [],
  steps: [],
});

describe('recipeStats', () => {
  const recipes = [recipe('1', 'snack'), recipe('2', 'plat'), recipe('3', 'plat')];

  it('compte les recettes de chaque catégorie', () => {
    expect(countByCategory(recipes)).toEqual({
      entree: 0,
      plat: 2,
      dessert: 0,
      'petit-dejeuner': 0,
      snack: 1,
    });
  });

  it('garde les catégories non vides, de la plus fournie à la moins fournie', () => {
    expect(toCategoryStats(countByCategory(recipes))).toEqual([
      { category: 'plat', count: 2 },
      { category: 'snack', count: 1 },
    ]);
  });
});
