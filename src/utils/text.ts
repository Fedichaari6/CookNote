// "Crêpes Sucrées " -> "crepes sucrees" : pour comparer sans accents ni majuscules.
export function normalizeText(text: string): string {
  // NFD sépare la lettre de son accent ("ê" -> "e" + "^"), puis on retire les accents.
  const decomposed = typeof text.normalize === 'function' ? text.normalize('NFD') : text;
  return decomposed
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}
