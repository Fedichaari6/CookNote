import { useMemo, useState } from 'react';
import { FlatList, Modal, StyleSheet, View } from 'react-native';
import type { Recipe } from '@/types';
import { spacing, useTheme } from '@/theme';
import { normalizeText } from '@/utils/text';
import { AppText, IconButton, Separator } from '@/components/atoms';
import { RecipeCard, SearchBar } from '@/components/molecules';

type RecipePickerModalProps = {
  visible: boolean;
  recipes: readonly Recipe[];
  onSelect: (recipe: Recipe) => void;
  onClose: () => void;
};

// Fenêtre modale : choisir une recette dans une liste filtrable.
export function RecipePickerModal({ visible, recipes, onSelect, onClose }: RecipePickerModalProps) {
  const { colors } = useTheme();
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const query = normalizeText(search);
    return query.length === 0
      ? recipes
      : recipes.filter((recipe) => normalizeText(recipe.title).includes(query));
  }, [recipes, search]);

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <AppText variant="subtitle">Choisir une recette</AppText>
          <IconButton icon="close" accessibilityLabel="Fermer" onPress={onClose} />
        </View>
        <SearchBar value={search} onChangeText={setSearch} />
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <RecipeCard
              recipe={item}
              onPress={() => {
                onSelect(item);
                setSearch('');
              }}
            />
          )}
          ItemSeparatorComponent={Separator}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            <AppText color="muted" align="center">
              Aucune recette trouvée.
            </AppText>
          }
        />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.md, paddingTop: spacing.xl, gap: spacing.md },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});
