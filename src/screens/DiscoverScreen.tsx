import { useEffect, useMemo, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useShallow } from 'zustand/react/shallow';
import { AppText, Button, IconButton } from '@/components/atoms';
import { CategoryCard, RecipeCard, SearchBar } from '@/components/molecules';
import { FilterBar, RecipeList, StatusView } from '@/components/organisms';
import { AppLayout } from '@/components/templates';
import { useDebounce } from '@/hooks/useDebounce';
import type { DiscoverStackScreenProps } from '@/navigation/types';
import { useRecipesStore } from '@/store/useRecipesStore';
import { spacing } from '@/theme';
import type { Difficulty } from '@/types';
import { CATEGORIES } from '@/utils/recipeMeta';

type Props = DiscoverStackScreenProps<'Discover'>;

export function DiscoverScreen({ navigation }: Props) {
  // useShallow : plusieurs valeurs lues d'un coup, sans rendu inutile.
  const {
    recipeOfDay,
    searchResults,
    categoryCounts,
    loadRecipeOfDay,
    loadCategoryCounts,
    searchRecipes,
  } = useRecipesStore(
    useShallow((state) => ({
      recipeOfDay: state.recipeOfDay,
      searchResults: state.searchResults,
      categoryCounts: state.categoryCounts,
      loadRecipeOfDay: state.loadRecipeOfDay,
      loadCategoryCounts: state.loadCategoryCounts,
      searchRecipes: state.searchRecipes,
    })),
  );

  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
  const [maxDuration, setMaxDuration] = useState<number | null>(null);
  // Debounce : la recherche ne part que 400 ms après la dernière frappe.
  const debouncedQuery = useDebounce(query, 400);

  const isSearching = debouncedQuery.trim().length > 0 || difficulty !== null || maxDuration !== null;

  // Recette du jour : chargée au premier affichage.
  useEffect(() => {
    if (recipeOfDay.status === 'idle') {
      void loadRecipeOfDay();
    }
  }, [recipeOfDay.status, loadRecipeOfDay]);

  // Nombre de recettes par catégorie : une seule fois. En cas d'échec, la grille reste utilisable.
  useEffect(() => {
    if (categoryCounts.status === 'idle') {
      void loadCategoryCounts();
    }
  }, [categoryCounts.status, loadCategoryCounts]);

  // Recherche : relancée quand le texte "debouncé" change.
  useEffect(() => {
    if (isSearching) {
      void searchRecipes(debouncedQuery);
    }
  }, [debouncedQuery, isSearching, searchRecipes]);

  // Filtres appliqués sur les résultats (valeur dérivée, recalculée seulement si besoin).
  const filteredResults = useMemo(
    () =>
      searchResults.data.filter(
        (recipe) =>
          (difficulty === null || recipe.difficulty === difficulty) &&
          (maxDuration === null || recipe.durationMin <= maxDuration),
      ),
    [searchResults.data, difficulty, maxDuration],
  );

  const openRecipe = (recipeId: string) => navigation.navigate('RecipeDetail', { recipeId });

  const recipeOfDayCard = (
    <View style={styles.section}>
      <AppText variant="subtitle">⭐ Recette du jour</AppText>
      {recipeOfDay.status === 'error' && recipeOfDay.error !== null ? (
        <StatusView kind="error" message={recipeOfDay.error} onRetry={() => void loadRecipeOfDay()} />
      ) : recipeOfDay.data === null ? (
        <StatusView kind="loading" />
      ) : (
        <>
          <RecipeCard recipe={recipeOfDay.data} onPress={openRecipe} />
          <Button
            label="🎲 Une autre idée"
            variant="secondary"
            size="sm"
            loading={recipeOfDay.status === 'loading'}
            onPress={() => void loadRecipeOfDay()}
          />
        </>
      )}
      <AppText variant="subtitle">Catégories</AppText>
    </View>
  );

  function renderResults() {
    if (searchResults.status === 'error' && searchResults.error !== null) {
      return (
        <StatusView
          kind="error"
          message={searchResults.error}
          onRetry={() => void searchRecipes(debouncedQuery)}
        />
      );
    }
    if (searchResults.status === 'loading' || searchResults.status === 'idle') {
      return <StatusView kind="loading" message="Recherche…" />;
    }
    return (
      <RecipeList
        recipes={filteredResults}
        onSelect={openRecipe}
        emptyMessage="Aucune recette ne correspond à votre recherche."
      />
    );
  }

  return (
    <AppLayout
      title="Découvrir"
      scrollable={false}
      safeEdges={['top']}
      headerRight={
        <IconButton icon="user" accessibilityLabel="Profil" onPress={() => navigation.navigate('Profile')} />
      }
    >
      {/* Barre de recherche HORS de la liste : elle garde le focus pendant la frappe. */}
      <SearchBar value={query} onChangeText={setQuery} placeholder="Titre ou ingrédient…" />
      <FilterBar
        difficulty={difficulty}
        maxDuration={maxDuration}
        onDifficultyChange={setDifficulty}
        onMaxDurationChange={setMaxDuration}
      />

      {isSearching ? (
        renderResults()
      ) : (
        <FlatList
          data={CATEGORIES}
          numColumns={2}
          keyExtractor={(item) => item}
          ListHeaderComponent={recipeOfDayCard}
          renderItem={({ item }) => (
            <View style={styles.cell}>
              <CategoryCard
                category={item}
                count={categoryCounts.data?.[item]}
                onPress={(category) => navigation.navigate('Category', { category })}
              />
            </View>
          )}
          columnWrapperStyle={styles.columns}
          contentContainerStyle={styles.grid}
        />
      )}
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  section: { gap: spacing.sm, marginBottom: spacing.sm },
  grid: { gap: spacing.sm, paddingBottom: spacing.lg },
  columns: { gap: spacing.sm },
  cell: { flex: 1 },
});
