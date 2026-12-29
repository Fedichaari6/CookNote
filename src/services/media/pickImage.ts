import { launchImageLibrary } from 'react-native-image-picker';
import type { PickedImage } from './types';

// Ouvre la galerie. Renvoie null si l'utilisateur annule.
export async function pickImage(): Promise<PickedImage | null> {
  const result = await launchImageLibrary({
    mediaType: 'photo',
    selectionLimit: 1,
    quality: 0.8,
  });

  if (result.didCancel === true || result.errorCode !== undefined) {
    return null;
  }

  const asset = result.assets?.[0];
  if (asset?.uri === undefined) {
    return null;
  }

  return {
    uri: asset.uri,
    name: asset.fileName ?? 'photo.jpg',
    mimeType: asset.type ?? 'image/jpeg',
    width: asset.width ?? 0,
    height: asset.height ?? 0,
  };
}
