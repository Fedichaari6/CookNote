import { useEffect } from 'react';
import { IconButton } from '@/components/atoms';
import { RecipeList, StatusView } from '@/components/organisms';
import { AppLayout } from '@/components/templates';
import type { DiscoverStackScreenProps } from '@/navigation/types';
import { useRecipesStore } from '@/store/useRecipesStore';
import { CATEGORY_META } from '@/utils/recipeMeta';

type Props = DiscoverStackScreenProps<'Category'>;

export function CategoryScreen({ route, navigation }: Props) {
  const { category } = route.params;
  const categoryRecipes = useRecipesStore((state) => state.categoryRecipes);
  const loadCategory = useRecipesStore((state) => state.loadCategory);

  // Rechargé si on ouvre une autre catégorie.
  useEffect(() => {
    void loadCategory(category);
  }, [category, loadCategory]);

  // On n'affiche que les données de CETTE catégorie.
  const isCurrent = categoryRecipes.category === category;

  function renderContent() {
    if (!isCurrent || categoryRecipes.status === 'loading' || categoryRecipes.status === 'idle') {
      return <StatusView kind="loading" />;
    }
    if (categoryRecipes.status === 'error') {
      return (
        <StatusView
          kind="error"
          message={categoryRecipes.error ?? 'Erreur de chargement.'}
          onRetry={() => void loadCategory(category)}
        />
      );
    }
    return (
      <RecipeList
        recipes={categoryRecipes.data}
        onSelect={(recipeId) => navigation.navigate('RecipeDetail', { recipeId })}
        emptyMessage="Aucune recette dans cette catégorie."
      />
    );
  }

  return (
    <AppLayout
      title={`${CATEGORY_META[category].emoji} ${CATEGORY_META[category].label}`}
      scrollable={false}
      safeEdges={['top']}
      headerLeft={
        <IconButton icon="back" accessibilityLabel="Retour" onPress={() => navigation.goBack()} />
      }
    >
      {renderContent()}
    </AppLayout>
  );
}
