import type { ImageSourcePropType } from 'react-native';

// Metro ne sait inclure une image que si son chemin est écrit en dur dans un require().
// D'où cette table : nom de fichier du JSON -> image embarquée dans l'application.
const CATALOG_IMAGES: Record<string, ImageSourcePropType> = {
  'r-001.jpg': require('../../assets/recipes/r-001.jpg'),
  'r-002.jpg': require('../../assets/recipes/r-002.jpg'),
  'r-003.jpg': require('../../assets/recipes/r-003.jpg'),
  'r-004.jpg': require('../../assets/recipes/r-004.jpg'),
  'r-005.jpg': require('../../assets/recipes/r-005.jpg'),
  'r-006.jpg': require('../../assets/recipes/r-006.jpg'),
  'r-007.jpg': require('../../assets/recipes/r-007.jpg'),
  'r-008.jpg': require('../../assets/recipes/r-008.jpg'),
  'r-009.jpg': require('../../assets/recipes/r-009.jpg'),
  'r-010.jpg': require('../../assets/recipes/r-010.jpg'),
  'r-011.jpg': require('../../assets/recipes/r-011.jpg'),
  'r-012.jpg': require('../../assets/recipes/r-012.jpg'),
  'r-013.jpg': require('../../assets/recipes/r-013.jpg'),
  'r-014.jpg': require('../../assets/recipes/r-014.jpg'),
  'r-015.jpg': require('../../assets/recipes/r-015.jpg'),
  'r-016.jpg': require('../../assets/recipes/r-016.jpg'),
  'r-017.jpg': require('../../assets/recipes/r-017.jpg'),
  'r-018.jpg': require('../../assets/recipes/r-018.jpg'),
  'r-019.jpg': require('../../assets/recipes/r-019.jpg'),
  'r-020.jpg': require('../../assets/recipes/r-020.jpg'),
  'r-021.jpg': require('../../assets/recipes/r-021.jpg'),
  'r-022.jpg': require('../../assets/recipes/r-022.jpg'),
  'r-023.jpg': require('../../assets/recipes/r-023.jpg'),
};

// Image d'une recette : photo locale (file://) ou image du catalogue.
export function getRecipeImageSource(image: string | null): ImageSourcePropType | undefined {
  if (image === null) return undefined;
  if (image.startsWith('file://') || image.startsWith('content://')) {
    return { uri: image };
  }
  // noUncheckedIndexedAccess : la valeur peut être undefined si le nom est inconnu.
  return CATALOG_IMAGES[image];
}
