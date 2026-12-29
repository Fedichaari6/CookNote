import { useIsFocused } from '@react-navigation/native';
import { CameraCapture, CameraPermissionGate } from '@/components/organisms';
import type { MyRecipesStackScreenProps } from '@/navigation/types';
import { persistPhoto, toFileUri } from '@/services/media';

type Props = MyRecipesStackScreenProps<'RecipeCamera'>;

// Prend la photo d'une recette puis revient au formulaire avec son URI.
export function RecipeCameraScreen({ navigation }: Props) {
  // La caméra ne tourne que si l'écran est affiché (économie de batterie).
  const isFocused = useIsFocused();

  async function handleCaptured(filePath: string) {
    // Copie dans le dossier Documents : la photo survit au redémarrage de l'app.
    const photoUri = await persistPhoto(toFileUri(filePath), 'recipe');
    // popTo : retour au formulaire existant ; merge garde son paramètre recipeId.
    navigation.popTo('RecipeForm', { photoUri }, { merge: true });
  }

  return (
    <CameraPermissionGate onClose={() => navigation.goBack()}>
      <CameraCapture
        isActive={isFocused}
        onCaptured={handleCaptured}
        onClose={() => navigation.goBack()}
      />
    </CameraPermissionGate>
  );
}
