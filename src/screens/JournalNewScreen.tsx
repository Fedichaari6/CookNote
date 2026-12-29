import { useEffect, useMemo, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { AppText, Button, IconButton } from '@/components/atoms';
import { FormField, RatingStars, RecipeCard } from '@/components/molecules';
import { PhotoPicker, RecipePickerModal } from '@/components/organisms';
import { AppLayout } from '@/components/templates';
import type { JournalStackScreenProps } from '@/navigation/types';
import { getErrorMessage } from '@/repositories/errors';
import { persistPhoto, pickImage } from '@/services/media';
import { useJournalStore } from '@/store/useJournalStore';
import { useMyRecipes, useRecipesStore } from '@/store/useRecipesStore';
import { spacing } from '@/theme';
import type { Rating, Recipe } from '@/types';
import { hasErrors, todayIsoDate, validateJournalForm } from '@/utils/validators';

type Props = JournalStackScreenProps<'JournalNew'>;

export function JournalNewScreen({ route, navigation }: Props) {
  const catalog = useRecipesStore((state) => state.catalog);
  const loadCatalog = useRecipesStore((state) => state.loadCatalog);
  const findRecipe = useRecipesStore((state) => state.findRecipe);
  const myRecipes = useMyRecipes();
  const addEntry = useJournalStore((state) => state.addEntry);

  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [date, setDate] = useState(todayIsoDate);
  const [rating, setRating] = useState<Rating | null>(null);
  const [comment, setComment] = useState('');
  const [pickerVisible, setPickerVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [photoBusy, setPhotoBusy] = useState(false);

  // Catalogue nécessaire pour la liste de choix.
  useEffect(() => {
    if (catalog.status === 'idle') {
      void loadCatalog();
    }
  }, [catalog.status, loadCatalog]);

  // Retour de la caméra : la photo est déjà copiée dans Documents.
  const returnedPhoto = route.params?.photoUri;
  useEffect(() => {
    if (returnedPhoto !== undefined) setPhotoUri(returnedPhoto);
  }, [returnedPhoto]);

  // Retour du scan QR : l'identifiant a déjà été vérifié, on charge la recette.
  const scannedRecipeId = route.params?.scannedRecipeId;
  useEffect(() => {
    if (scannedRecipeId === undefined) return;
    let ignore = false; // évite une mise à jour si l'écran a été quitté entre-temps
    findRecipe(scannedRecipeId)
      .then((found) => {
        if (!ignore) setRecipe(found);
      })
      .catch((error: unknown) => {
        if (!ignore) Alert.alert('Recette', getErrorMessage(error));
      });
    return () => {
      ignore = true;
    };
  }, [scannedRecipeId, findRecipe]);

  const choices = useMemo(() => [...myRecipes, ...catalog.data], [myRecipes, catalog.data]);
  const errors = useMemo(
    () => validateJournalForm({ recipeId: recipe?.id ?? null, date, rating }),
    [recipe, date, rating],
  );
  const shown = submitted ? errors : {};

  async function handlePickFromGallery() {
    setPhotoBusy(true);
    try {
      const picked = await pickImage();
      if (picked !== null) setPhotoUri(await persistPhoto(picked.uri, 'journal'));
    } catch (error) {
      Alert.alert('Galerie', getErrorMessage(error));
    } finally {
      setPhotoBusy(false);
    }
  }

  function handleSave() {
    setSubmitted(true);
    if (recipe === null || rating === null || hasErrors(errors)) return;
    const entry = addEntry({
      recipeId: recipe.id,
      recipeTitle: recipe.title,
      photoUri,
      date,
      rating,
      comment: comment.trim(),
    });
    navigation.replace('JournalDetail', { entryId: entry.id });
  }

  return (
    <AppLayout
      title="Nouvelle entrée"
      safeEdges={['top']}
      headerLeft={
        <IconButton icon="back" accessibilityLabel="Retour" onPress={() => navigation.goBack()} />
      }
    >
      <View style={styles.group}>
        <AppText variant="subtitle">Recette réalisée</AppText>
        {recipe !== null && <RecipeCard recipe={recipe} onPress={() => setPickerVisible(true)} />}
        <View style={styles.row}>
          <View style={styles.flex}>
            <Button
              label="📋 Choisir"
              variant="secondary"
              size="sm"
              onPress={() => setPickerVisible(true)}
            />
          </View>
          <View style={styles.flex}>
            <Button
              label="🔳 Scanner un QR"
              variant="secondary"
              size="sm"
              onPress={() => navigation.navigate('ScanQr')}
            />
          </View>
        </View>
        {shown.recipeId !== undefined && (
          <AppText variant="caption" color="danger">
            {shown.recipeId}
          </AppText>
        )}
      </View>

      <PhotoPicker
        uri={photoUri}
        busy={photoBusy}
        onTakePhoto={() => navigation.navigate('JournalCamera')}
        onPickFromGallery={() => void handlePickFromGallery()}
        onRemove={() => setPhotoUri(null)}
      />

      <FormField
        label="Date (AAAA-MM-JJ)"
        value={date}
        onChangeText={setDate}
        keyboardType="numbers-and-punctuation"
        error={shown.date}
      />

      <View style={styles.group}>
        <AppText variant="label">Note</AppText>
        <RatingStars value={rating ?? 0} onChange={setRating} size={32} />
        {shown.rating !== undefined && (
          <AppText variant="caption" color="danger">
            {shown.rating}
          </AppText>
        )}
      </View>

      <FormField
        label="Commentaire"
        value={comment}
        onChangeText={setComment}
        placeholder="Ce que j'ai changé, ce que je referais…"
        multiline
      />

      <Button label="Enregistrer dans le carnet" onPress={handleSave} />

      <RecipePickerModal
        visible={pickerVisible}
        recipes={choices}
        onSelect={(selected) => {
          setRecipe(selected);
          setPickerVisible(false);
        }}
        onClose={() => setPickerVisible(false)}
      />
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  group: { gap: spacing.sm },
  row: { flexDirection: 'row', gap: spacing.sm },
  flex: { flex: 1 },
});
