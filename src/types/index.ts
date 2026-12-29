export type {
  Category,
  Difficulty,
  Ingredient,
  Recipe,
  RecipeInput,
  RecipeUpdate,
} from './recipe';
export type { User, Account } from './user';
export type { ShoppingItem } from './shopping';
export type { Rating, JournalEntry, JournalInput } from './journal';

// État d'une opération asynchrone (chargement, connexion, inscription...).
export type Status = 'idle' | 'loading' | 'success' | 'error';
