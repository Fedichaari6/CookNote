import type { Category, Difficulty } from '@/types';

type CategoryMeta = { label: string; emoji: string };

// Record<Category, ...> : si on ajoute une catégorie à l'union (ex. "boisson"),
// TypeScript signale ici qu'il manque son libellé.
export const CATEGORY_META: Record<Category, CategoryMeta> = {
  entree: { label: 'Entrées', emoji: '🥗' },
  plat: { label: 'Plats', emoji: '🍝' },
  dessert: { label: 'Desserts', emoji: '🍰' },
  'petit-dejeuner': { label: 'Petit-déjeuner', emoji: '🥐' },
  snack: { label: 'Snacks', emoji: '🥪' },
};

export const CATEGORIES: readonly Category[] = [
  'entree',
  'plat',
  'dessert',
  'petit-dejeuner',
  'snack',
];

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  facile: 'Facile',
  moyen: 'Moyen',
  difficile: 'Difficile',
};

export const DIFFICULTIES: readonly Difficulty[] = ['facile', 'moyen', 'difficile'];
