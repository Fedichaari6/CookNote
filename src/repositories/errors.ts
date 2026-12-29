// Erreur typée levée par getById quand l'identifiant n'existe pas (ex. QR inconnu).
export class RecipeNotFoundError extends Error {
  readonly recipeId: string;

  constructor(recipeId: string) {
    super(`Aucune recette ne correspond à l'identifiant « ${recipeId} ».`);
    this.name = 'RecipeNotFoundError';
    this.recipeId = recipeId;
    // Garantit que "instanceof RecipeNotFoundError" fonctionne après transpilation.
    Object.setPrototypeOf(this, RecipeNotFoundError.prototype);
  }
}

// Erreur levée par le mode « Simuler des erreurs » (1 requête sur 3).
export class SimulatedError extends Error {
  constructor() {
    super('La source de données ne répond pas (erreur simulée).');
    this.name = 'SimulatedError';
    Object.setPrototypeOf(this, SimulatedError.prototype);
  }
}

export const isRecipeNotFoundError = (error: unknown): error is RecipeNotFoundError =>
  error instanceof RecipeNotFoundError;

// Transforme n'importe quelle erreur (unknown) en message lisible.
export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return 'Une erreur inattendue est survenue.';
}
