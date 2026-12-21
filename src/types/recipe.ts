// Unions de littéraux : une valeur hors liste est refusée à la compilation.
export type Category = 'entree' | 'plat' | 'dessert' | 'petit-dejeuner' | 'snack';

export type Difficulty = 'facile' | 'moyen' | 'difficile';

export interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
}

export interface Recipe {
  readonly id: string;
  title: string;
  category: Category;
  difficulty: Difficulty;
  durationMin: number;
  servings: number;
  // Nom d'une image du catalogue ("r-001.jpg") ou URI d'une photo locale ("file://...").
  image: string | null;
  ingredients: Ingredient[];
  steps: string[];
  // Présent uniquement pour les recettes créées par un utilisateur.
  authorId?: string;
}

// Données d'une recette sans identifiant : utilisé par le formulaire et la création.
export type RecipeInput = Omit<Recipe, 'id'>;

// Modification partielle d'une recette existante.
export type RecipeUpdate = Partial<RecipeInput>;
