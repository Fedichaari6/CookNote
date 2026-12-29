import type { ReactElement } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import type { Recipe } from '@/types';
import { spacing } from '@/theme';
import { AppText, Separator } from '@/components/atoms';
import { RecipeCard } from '@/components/molecules';

type RecipeListProps = {
  recipes: readonly Recipe[];
  onSelect: (id: Recipe['id']) => void;
  onDelete?: (id: Recipe['id']) => void;
  emptyMessage?: string;
  header?: ReactElement;
};

// Organisme : liste complète de recettes. Aucun appel au store ici :
// les données arrivent en props depuis l'écran.
export function RecipeList({
  recipes,
  onSelect,
  onDelete,
  emptyMessage = 'Aucune recette.',
  header,
}: RecipeListProps) {
  return (
    <FlatList
      data={recipes}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <RecipeCard recipe={item} onPress={onSelect} onDelete={onDelete} />}
      ItemSeparatorComponent={Separator}
      ListHeaderComponent={header}
      ListEmptyComponent={
        <AppText color="muted" align="center" style={styles.empty}>
          {emptyMessage}
        </AppText>
      }
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    />
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: spacing.lg, flexGrow: 1 },
  empty: { paddingVertical: spacing.xl },
});
