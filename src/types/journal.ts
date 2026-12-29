import type { Recipe } from './recipe';

export type Rating = 1 | 2 | 3 | 4 | 5;

export interface JournalEntry {
  readonly id: string;
  recipeId: Recipe['id'];
  recipeTitle: string;
  // Photo copiée dans le dossier Documents de l'application (file://...).
  photoUri: string | null;
  // Date au format AAAA-MM-JJ.
  date: string;
  rating: Rating;
  comment: string;
}

export type JournalInput = Omit<JournalEntry, 'id'>;
