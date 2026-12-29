import { useEffect, useMemo, useState } from 'react';
import { Alert, View, StyleSheet } from 'react-native';
import { IconButton } from '@/components/atoms';
import { SegmentedControl, type SegmentOption } from '@/components/molecules';
import { RecipeList, StatusView } from '@/components/organisms';
import { AppLayout } from '@/components/templates';
import type { MyRecipesStackScreenProps } from '@/navigation/types';
import { useFavoriteIds } from '@/store/useFavoritesStore';
import { useMyRecipes, useRecipesStore } from '@/store/useRecipesStore';
import { spacing } from '@/theme';

type Props = MyRecipesStackScreenProps<'MyRecipes'>;
type Segment = 'favorites' | 'mine';

const SEGMENTS: readonly SegmentOption<Segment>[] = [
  { value: 'favorites', label: '❤️ Favoris' },
  { value: 'mine', label: '👨‍🍳 Créées par moi' },
];

export function MyRecipesScreen({ navigation }: Props) {
  const [segment, setSegment] = useState<Segment>('favorites');

  const catalog = useRecipesStore((state) => state.catalog);
  const loadCatalog = useRecipesStore((state) => state.loadCatalog);
  const deleteRecipe = useRecipesStore((state) => state.deleteRecipe);
  const myRecipes = useMyRecipes();
  const favoriteIds = useFavoriteIds();

  // Le catalogue est nécessaire pour afficher les favoris.
  useEffect(() => {
    if (catalog.status === 'idle') {
      void loadCatalog();
    }
  }, [catalog.status, loadCatalog]);

  // Favoris = recettes du catalogue ET recettes personnelles marquées ❤️.
  const favorites = useMemo(
    () => [...myRecipes, ...catalog.data].filter((recipe) => favoriteIds.includes(recipe.id)),
    [myRecipes, catalog.data, favoriteIds],
  );

  const openRecipe = (recipeId: string) => navigation.navigate('RecipeDetail', { recipeId });

  function confirmDelete(recipeId: string) {
    const recipe = myRecipes.find((item) => item.id === recipeId);
    if (recipe === undefined) return;
    Alert.alert('Supprimer la recette', `Supprimer « ${recipe.title} » définitivement ?`, [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Supprimer', style: 'destructive', onPress: () => deleteRecipe(recipeId) },
    ]);
  }

  function renderFavorites() {
    if (catalog.status === 'error') {
      return (
        <StatusView
          kind="error"
          message={catalog.error ?? 'Erreur de chargement.'}
          onRetry={() => void loadCatalog()}
        />
      );
    }
    if (catalog.status !== 'success') {
      return <StatusView kind="loading" />;
    }
    return (
      <RecipeList
        recipes={favorites}
        onSelect={openRecipe}
        emptyMessage="Aucun favori pour l'instant. Touchez ❤️ sur une recette."
      />
    );
  }

  return (
    <AppLayout
      title="Mes recettes"
      scrollable={false}
      safeEdges={['top']}
      headerLeft={
        <IconButton icon="user" accessibilityLabel="Profil" onPress={() => navigation.navigate('Profile')} />
      }
      headerRight={
        <IconButton
          icon="plus"
          filled
          accessibilityLabel="Créer une recette"
          onPress={() => navigation.navigate('RecipeForm')}
        />
      }
    >
      <SegmentedControl options={SEGMENTS} value={segment} onChange={setSegment} />
      <View style={styles.list}>
        {segment === 'favorites' ? (
          renderFavorites()
        ) : (
          <RecipeList
            recipes={myRecipes}
            onSelect={openRecipe}
            onDelete={confirmDelete}
            emptyMessage="Vous n'avez pas encore créé de recette. Touchez ＋ pour commencer."
          />
        )}
      </View>
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  list: { flex: 1, marginTop: spacing.xs },
});
