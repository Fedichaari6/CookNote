import { FlatList, StyleSheet } from 'react-native';
import { IconButton, Separator } from '@/components/atoms';
import { JournalEntryCard } from '@/components/molecules';
import { StatusView } from '@/components/organisms';
import { AppLayout } from '@/components/templates';
import type { JournalStackScreenProps } from '@/navigation/types';
import { useJournalEntries } from '@/store/useJournalStore';
import { spacing } from '@/theme';

type Props = JournalStackScreenProps<'Journal'>;

export function JournalScreen({ navigation }: Props) {
  const entries = useJournalEntries();

  return (
    <AppLayout
      title="Carnet de cuisine"
      scrollable={false}
      safeEdges={['top']}
      headerLeft={
        <IconButton icon="user" accessibilityLabel="Profil" onPress={() => navigation.navigate('Profile')} />
      }
      headerRight={
        <IconButton
          icon="plus"
          filled
          accessibilityLabel="Nouvelle entrée"
          onPress={() => navigation.navigate('JournalNew')}
        />
      }
    >
      <FlatList
        data={entries}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <JournalEntryCard
            entry={item}
            onPress={(entryId) => navigation.navigate('JournalDetail', { entryId })}
          />
        )}
        ItemSeparatorComponent={Separator}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <StatusView
            kind="empty"
            icon="book"
            message="Votre carnet est vide. Photographiez un plat réalisé et notez-le avec ＋."
          />
        }
      />
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  list: { flexGrow: 1, paddingBottom: spacing.lg },
});
