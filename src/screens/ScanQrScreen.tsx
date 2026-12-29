import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { Button } from '@/components/atoms';
import { CameraPermissionGate, QrScanner } from '@/components/organisms';
import type { JournalStackScreenProps } from '@/navigation/types';
import { getErrorMessage, isRecipeNotFoundError } from '@/repositories/errors';
import { useRecipesStore } from '@/store/useRecipesStore';
import { spacing } from '@/theme';
import { parseRecipeQr } from '@/utils/qr';

type Props = JournalStackScreenProps<'ScanQr'>;

type ScanState =
  | { kind: 'scanning' }
  | { kind: 'checking' }
  | { kind: 'error'; message: string };

// Modale de scan : lit cooknote://recipe/{id} et vérifie que la recette existe.
export function ScanQrScreen({ navigation }: Props) {
  const isFocused = useIsFocused();
  const findRecipe = useRecipesStore((state) => state.findRecipe);
  const [scan, setScan] = useState<ScanState>({ kind: 'scanning' });

  async function handleScanned(value: string) {
    const recipeId = parseRecipeQr(value);
    if (recipeId === null) {
      setScan({ kind: 'error', message: `QR code non reconnu : « ${value} ».` });
      return;
    }
    setScan({ kind: 'checking' });
    try {
      // getById lève RecipeNotFoundError si l'identifiant n'existe pas.
      const recipe = await findRecipe(recipeId);
      navigation.popTo('JournalNew', { scannedRecipeId: recipe.id }, { merge: true });
    } catch (error) {
      setScan({
        kind: 'error',
        message: isRecipeNotFoundError(error)
          ? `Recette inconnue : aucune recette n'a l'identifiant « ${error.recipeId} ».`
          : getErrorMessage(error),
      });
    }
  }

  const message =
    scan.kind === 'error'
      ? scan.message
      : scan.kind === 'checking'
        ? 'Recherche de la recette…'
        : undefined;

  return (
    <CameraPermissionGate onClose={() => navigation.goBack()}>
      <View style={styles.container}>
        <QrScanner
          isActive={isFocused && scan.kind === 'scanning'}
          message={message}
          onScanned={(value) => void handleScanned(value)}
          onClose={() => navigation.goBack()}
        />
        {scan.kind === 'error' && (
          <View style={styles.retry}>
            <Button label="Scanner à nouveau" onPress={() => setScan({ kind: 'scanning' })} />
          </View>
        )}
      </View>
    </CameraPermissionGate>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  retry: { position: 'absolute', top: 100, left: spacing.lg, right: spacing.lg },
});
