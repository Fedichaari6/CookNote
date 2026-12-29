import { ScrollView, StyleSheet, View } from 'react-native';
import type { Difficulty } from '@/types';
import { spacing } from '@/theme';
import { DIFFICULTIES, DIFFICULTY_LABELS } from '@/utils/recipeMeta';
import { AppText, Chip } from '@/components/atoms';

export const DURATION_OPTIONS: readonly number[] = [15, 30, 45];

type FilterBarProps = {
  difficulty: Difficulty | null;
  maxDuration: number | null;
  onDifficultyChange: (difficulty: Difficulty | null) => void;
  onMaxDurationChange: (minutes: number | null) => void;
};

// Filtres de la recherche : difficulté et durée maximale (un 2e appui désélectionne).
export function FilterBar({
  difficulty,
  maxDuration,
  onDifficultyChange,
  onMaxDurationChange,
}: FilterBarProps) {
  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        <AppText variant="caption" color="muted">
          Difficulté
        </AppText>
        {DIFFICULTIES.map((value) => (
          <Chip
            key={value}
            label={DIFFICULTY_LABELS[value]}
            selected={difficulty === value}
            onPress={() => onDifficultyChange(difficulty === value ? null : value)}
          />
        ))}
      </ScrollView>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        <AppText variant="caption" color="muted">
          Durée max
        </AppText>
        {DURATION_OPTIONS.map((minutes) => (
          <Chip
            key={minutes}
            label={`≤ ${minutes} min`}
            selected={maxDuration === minutes}
            onPress={() => onMaxDurationChange(maxDuration === minutes ? null : minutes)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm },
  row: { alignItems: 'center', gap: spacing.sm },
});
