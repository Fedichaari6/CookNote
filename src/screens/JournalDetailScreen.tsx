import { Alert, Image, StyleSheet, View } from 'react-native';
import { AppText, Button, IconButton } from '@/components/atoms';
import { RatingStars } from '@/components/molecules';
import { StatusView } from '@/components/organisms';
import { AppLayout } from '@/components/templates';
import type { JournalStackScreenProps } from '@/navigation/types';
import { useJournalEntry, useJournalStore } from '@/store/useJournalStore';
import { radius, spacing, useTheme } from '@/theme';

type Props = JournalStackScreenProps<'JournalDetail'>;

export function JournalDetailScreen({ route, navigation }: Props) {
  const { colors } = useTheme();
  const entry = useJournalEntry(route.params.entryId);
  const deleteEntry = useJournalStore((state) => state.deleteEntry);

  const backButton = (
    <IconButton icon="back" accessibilityLabel="Retour" onPress={() => navigation.goBack()} />
  );

  if (entry === undefined) {
    return (
      <AppLayout title="Entrée" safeEdges={['top']} headerLeft={backButton}>
        <StatusView kind="empty" icon="book" message="Cette entrée n'existe plus." />
      </AppLayout>
    );
  }

  function confirmDelete() {
    if (entry === undefined) return;
    Alert.alert('Supprimer', `Supprimer l'entrée « ${entry.recipeTitle} » du ${entry.date} ?`, [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: () => {
          deleteEntry(entry.id);
          navigation.goBack();
        },
      },
    ]);
  }

  return (
    <AppLayout title={entry.recipeTitle} safeEdges={['top']} headerLeft={backButton}>
      {entry.photoUri !== null ? (
        // La photo est dans le dossier Documents : elle s'affiche encore après un redémarrage.
        <Image source={{ uri: entry.photoUri }} style={styles.photo} resizeMode="cover" />
      ) : (
        <View style={[styles.photo, styles.placeholder, { backgroundColor: colors.primarySoft }]}>
          <AppText color="muted">Pas de photo</AppText>
        </View>
      )}

      <View style={[styles.box, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <AppText variant="caption" color="muted">
          Réalisé le {entry.date}
        </AppText>
        <RatingStars value={entry.rating} size={28} />
        <AppText>{entry.comment.length > 0 ? entry.comment : 'Aucun commentaire.'}</AppText>
      </View>

      <Button
        label="Voir la recette"
        variant="secondary"
        onPress={() =>
          navigation.navigate('App', {
            screen: 'DiscoverTab',
            params: { screen: 'RecipeDetail', params: { recipeId: entry.recipeId } },
          })
        }
      />
      <Button label="Supprimer l'entrée" variant="danger" onPress={confirmDelete} />
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  photo: { width: '100%', height: 260, borderRadius: radius.md },
  placeholder: { alignItems: 'center', justifyContent: 'center' },
  box: { gap: spacing.sm, padding: spacing.md, borderRadius: radius.md, borderWidth: 1 },
});
