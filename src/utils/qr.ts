// Format attendu des QR codes : cooknote://recipe/{id}
const QR_PREFIX = 'cooknote://recipe/';
const ID_REGEX = /^[\w-]+$/;

// Renvoie l'identifiant de recette contenu dans le QR code, ou null si le format est faux.
export function parseRecipeQr(value: string): string | null {
  const text = value.trim();
  if (!text.startsWith(QR_PREFIX)) return null;
  const id = text.slice(QR_PREFIX.length);
  return ID_REGEX.test(id) ? id : null;
}

export const buildRecipeQr = (recipeId: string): string => `${QR_PREFIX}${recipeId}`;
