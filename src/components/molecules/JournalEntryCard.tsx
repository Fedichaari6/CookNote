import { Image, Pressable, StyleSheet, View } from 'react-native';
import type { JournalEntry } from '@/types';
import { radius, spacing, useTheme } from '@/theme';
import { AppText, Icon } from '@/components/atoms';

type JournalEntryCardProps = {
  entry: JournalEntry;
  onPress: (id: JournalEntry['id']) => void;
};

export function JournalEntryCard({ entry, onPress }: JournalEntryCardProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => onPress(entry.id)}
      style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
    >
      {entry.photoUri !== null ? (
        <Image source={{ uri: entry.photoUri }} style={styles.photo} />
      ) : (
        <View style={[styles.photo, styles.placeholder, { backgroundColor: colors.primarySoft }]}>
          <Icon name="camera" size={24} />
        </View>
      )}
      <View style={styles.info}>
        <AppText variant="label" numberOfLines={1}>
          {entry.recipeTitle}
        </AppText>
        <AppText variant="caption" color="muted">
          {entry.date}
        </AppText>
        {/* Une molécule n'importe que des atomes : étoiles affichées en texte. */}
        <AppText color="warning">
          {'★'.repeat(entry.rating)}
          <AppText color="border">{'★'.repeat(5 - entry.rating)}</AppText>
        </AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
  },
  photo: { width: 64, height: 64, borderRadius: radius.sm },
  placeholder: { alignItems: 'center', justifyContent: 'center' },
  info: { flex: 1, gap: 2, justifyContent: 'center' },
});
