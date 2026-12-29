import { Image, Pressable, StyleSheet, View } from 'react-native';
import type { Recipe } from '@/types';
import { radius, spacing, useTheme } from '@/theme';
import { CATEGORY_META, DIFFICULTY_LABELS } from '@/utils/recipeMeta';
import { getRecipeImageSource } from '@/utils/recipeImages';
import { AppText, Badge, Icon, IconButton } from '@/components/atoms';

type RecipeCardProps = {
  recipe: Recipe;
  onPress: (id: Recipe['id']) => void;
  // Optionnel : affiche une corbeille (recettes personnelles).
  onDelete?: (id: Recipe['id']) => void;
};

export function RecipeCard({ recipe, onPress, onDelete }: RecipeCardProps) {
  const { colors } = useTheme();
  const source = getRecipeImageSource(recipe.image);
  const category = CATEGORY_META[recipe.category];

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => onPress(recipe.id)}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border, opacity: pressed ? 0.8 : 1 },
      ]}
    >
      {source !== undefined ? (
        <Image source={source} style={styles.image} resizeMode="cover" />
      ) : (
        <View style={[styles.image, styles.placeholder, { backgroundColor: colors.primarySoft }]}>
          <AppText variant="title">{category.emoji}</AppText>
        </View>
      )}
      <View style={styles.info}>
        <AppText variant="label" numberOfLines={2}>
          {recipe.title}
        </AppText>
        <View style={styles.meta}>
          <Icon name="clock" size={13} />
          <AppText variant="caption" color="muted">
            {recipe.durationMin} min · {category.label}
          </AppText>
        </View>
        <Badge label={DIFFICULTY_LABELS[recipe.difficulty]} tone="secondary" />
      </View>
      {onDelete !== undefined && (
        <IconButton
          icon="trash"
          size={16}
          accessibilityLabel={`Supprimer ${recipe.title}`}
          onPress={() => onDelete(recipe.id)}
        />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
  },
  image: { width: 72, height: 72, borderRadius: radius.sm },
  placeholder: { alignItems: 'center', justifyContent: 'center' },
  info: { flex: 1, gap: 4 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
});
