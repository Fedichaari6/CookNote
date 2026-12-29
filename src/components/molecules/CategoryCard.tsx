import { Pressable, StyleSheet } from 'react-native';
import type { Category } from '@/types';
import { radius, spacing, useTheme } from '@/theme';
import { CATEGORY_META } from '@/utils/recipeMeta';
import { AppText } from '@/components/atoms';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

// Case de la grille des catégories (FlatList à 2 colonnes).
export function CategoryCard({ category, onPress }: CategoryCardProps) {
  const { colors } = useTheme();
  const meta = CATEGORY_META[category];
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => onPress(category)}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.primarySoft, opacity: pressed ? 0.8 : 1 },
      ]}
    >
      <AppText style={styles.emoji}>{meta.emoji}</AppText>
      <AppText variant="label" align="center">
        {meta.label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.lg,
    borderRadius: radius.md,
  },
  emoji: { fontSize: 36, lineHeight: 44 },
});
