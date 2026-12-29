import { useEffect, useMemo, useState } from 'react';
import { Alert, Image, StyleSheet, View } from 'react-native';
import { useIsFocused, useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import { AppText, Badge, Button, IconButton } from '@/components/atoms';
import { Stepper } from '@/components/molecules';
import { StatusView } from '@/components/organisms';
import { AppLayout } from '@/components/templates';
import type { RecipeDetailParams } from '@/navigation/types';
import { useCurrentUserId } from '@/store/useAuthStore';
import { useIsFavorite, useToggleFavorite } from '@/store/useFavoritesStore';
import { useRecipesStore } from '@/store/useRecipesStore';
import { useShoppingActions } from '@/store/useShoppingStore';
import { radius, spacing, useTheme } from '@/theme';
import { CATEGORY_META, DIFFICULTY_LABELS } from '@/utils/recipeMeta';
import { getRecipeImageSource } from '@/utils/recipeImages';
import { formatQuantity, scaleIngredients } from '@/utils/scaleQuantity';

const MIN_SERVINGS = 1;
const MAX_SERVINGS = 8;

// Écran utilisé dans 2 stacks (Découvrir et Mes recettes) : on lit la route avec useRoute
// et on navigue avec useNavigation (typé grâce à "declare global" dans navigation/types.ts).
export function RecipeDetailScreen() {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const { recipeId } = useRoute<RouteProp<{ RecipeDetail: RecipeDetailParams }, 'RecipeDetail'>>()
    .params;
  const isFocused = useIsFocused();

  const detail = useRecipesStore((state) => state.detail);
  const loadRecipe = useRecipesStore((state) => state.loadRecipe);
  const deleteRecipe = useRecipesStore((state) => state.deleteRecipe);
  const userId = useCurrentUserId();
  const isFavorite = useIsFavorite(recipeId);
  const toggleFavorite = useToggleFavorite();
  const { addFromRecipe } = useShoppingActions();

  // null = nombre de personnes d'origine de la recette.
  const [servingsChoice, setServingsChoice] = useState<number | null>(null);

  // Chargé quand l'écran est affiché ET que le détail en mémoire est celui d'une autre recette.
  useEffect(() => {
    if (isFocused && detail.id !== recipeId) {
      void loadRecipe(recipeId);
    }
  }, [isFocused, detail.id, recipeId, loadRecipe]);

  const recipe = detail.id === recipeId ? detail.data : null;
  const servings = servingsChoice ?? recipe?.servings ?? 1;

  // Quantités recalculées à l'affichage (la recette d'origine n'est pas modifiée).
  const ingredients = useMemo(
    () => (recipe === null ? [] : scaleIngredients(recipe.ingredients, recipe.servings, servings)),
    [recipe, servings],
  );

  const backButton = (
    <IconButton icon="back" accessibilityLabel="Retour" onPress={() => navigation.goBack()} />
  );

  if (detail.id === recipeId && detail.status === 'error') {
    return (
      <AppLayout title="Recette" safeEdges={['top']} headerLeft={backButton}>
        <StatusView
          kind="error"
          message={detail.error ?? 'Erreur de chargement.'}
          onRetry={() => void loadRecipe(recipeId)}
        />
      </AppLayout>
    );
  }

  if (recipe === null) {
    return (
      <AppLayout title="Recette" safeEdges={['top']} headerLeft={backButton}>
        <StatusView kind="loading" />
      </AppLayout>
    );
  }

  const isMine = recipe.authorId !== undefined && recipe.authorId === userId;
  const imageSource = getRecipeImageSource(recipe.image);

  function handleAddToShopping() {
    if (recipe === null) return;
    addFromRecipe(recipe, servings);
    Alert.alert('Liste de courses', `Ingrédients ajoutés pour ${servings} personne(s).`, [
      { text: 'OK' },
      {
        text: 'Voir la liste',
        onPress: () => navigation.navigate('App', { screen: 'ShoppingTab' }),
      },
    ]);
  }

  function handleDelete() {
    if (recipe === null) return;
    Alert.alert('Supprimer la recette', `Supprimer « ${recipe.title} » définitivement ?`, [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: () => {
          deleteRecipe(recipe.id);
          navigation.goBack();
        },
      },
    ]);
  }

  return (
    <AppLayout
      title={recipe.title}
      safeEdges={['top']}
      headerLeft={backButton}
      headerRight={
        <IconButton
          icon={isFavorite ? 'heart' : 'heartOutline'}
          accessibilityLabel={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
          onPress={() => toggleFavorite(recipe.id)}
        />
      }
    >
      {imageSource !== undefined ? (
        <Image source={imageSource} style={styles.image} resizeMode="cover" />
      ) : (
        <View style={[styles.image, styles.placeholder, { backgroundColor: colors.primarySoft }]}>
          <AppText style={styles.emoji}>{CATEGORY_META[recipe.category].emoji}</AppText>
        </View>
      )}

      <View style={styles.badges}>
        <Badge label={CATEGORY_META[recipe.category].label} />
        <Badge label={DIFFICULTY_LABELS[recipe.difficulty]} tone="secondary" />
        <Badge label={`⏱️ ${recipe.durationMin} min`} tone="muted" />
        {isMine && <Badge label="Ma recette" tone="warning" />}
      </View>

      <Stepper
        label="Personnes"
        value={servings}
        min={MIN_SERVINGS}
        max={MAX_SERVINGS}
        onChange={setServingsChoice}
      />

      <View style={[styles.box, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <AppText variant="subtitle">Ingrédients</AppText>
        {ingredients.map((ingredient, index) => (
          <View key={`${index}-${ingredient.name}`} style={styles.ingredient}>
            <AppText style={styles.flex}>• {ingredient.name}</AppText>
            <AppText color="muted">
              {formatQuantity(ingredient.quantity)} {ingredient.unit}
            </AppText>
          </View>
        ))}
      </View>

      <View style={[styles.box, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <AppText variant="subtitle">Étapes</AppText>
        {recipe.steps.map((step, index) => (
          <View key={`${index}-${step}`} style={styles.step}>
            <AppText variant="label" color="primary">
              {index + 1}.
            </AppText>
            <AppText style={styles.flex}>{step}</AppText>
          </View>
        ))}
      </View>

      <Button label="🛒 Ajouter à ma liste de courses" onPress={handleAddToShopping} />
      {isMine && (
        <View style={styles.actions}>
          <View style={styles.flex}>
            <Button
              label="Modifier"
              variant="secondary"
              onPress={() =>
                navigation.navigate('App', {
                  screen: 'MyRecipesTab',
                  params: { screen: 'RecipeForm', params: { recipeId: recipe.id } },
                })
              }
            />
          </View>
          <View style={styles.flex}>
            <Button label="Supprimer" variant="danger" onPress={handleDelete} />
          </View>
        </View>
      )}
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  image: { width: '100%', height: 200, borderRadius: radius.md },
  placeholder: { alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 64, lineHeight: 76 },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  box: { gap: spacing.sm, padding: spacing.md, borderRadius: radius.md, borderWidth: 1 },
  ingredient: { flexDirection: 'row', gap: spacing.sm },
  step: { flexDirection: 'row', gap: spacing.sm },
  actions: { flexDirection: 'row', gap: spacing.sm },
  flex: { flex: 1 },
});
