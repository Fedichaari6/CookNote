import { keepLocalCopy } from '@react-native-documents/picker';

// Copie une photo (caméra ou galerie) dans le dossier Documents de l'application.
// Une URI temporaire (cache) peut être effacée par le système ; le dossier Documents,
// lui, est conservé jusqu'à la désinstallation : la photo s'affiche après un redémarrage.
export async function persistPhoto(sourceUri: string, prefix: 'recipe' | 'journal'): Promise<string> {
  const fileName = `${prefix}-${Date.now()}.jpg`;
  const [copy] = await keepLocalCopy({
    files: [{ uri: sourceUri, fileName }],
    destination: 'documentDirectory',
  });

  if (copy.status !== 'success') {
    throw new Error(`Impossible d'enregistrer la photo : ${copy.copyError}`);
  }
  return copy.localUri;
}

// VisionCamera renvoie un chemin sans préfixe : on le transforme en URI.
export const toFileUri = (path: string): string =>
  path.startsWith('file://') ? path : `file://${path}`;
