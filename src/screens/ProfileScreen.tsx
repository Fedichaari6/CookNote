import { useMemo } from 'react';
import { Alert, StyleSheet, Switch, View } from 'react-native';
import { AppText, Button, IconButton } from '@/components/atoms';
import { AppLayout } from '@/components/templates';
import { useDeleteAccount } from '@/hooks/useDeleteAccount';
import type { RootStackScreenProps } from '@/navigation/types';
import { useAuthStore, useCurrentUser } from '@/store/useAuthStore';
import { useFavoritesCount } from '@/store/useFavoritesStore';
import { useAverageRating, useJournalCount } from '@/store/useJournalStore';
import { useMyRecipes } from '@/store/useRecipesStore';
import { useSettingsStore } from '@/store/useSettingsStore';
import { radius, spacing, useTheme } from '@/theme';
import { CATEGORY_META } from '@/utils/recipeMeta';
import { countByCategory, toCategoryStats } from '@/utils/recipeStats';

type Props = RootStackScreenProps<'Profile'>;

export function ProfileScreen({ navigation }: Props) {
  const { colors, isDark, toggleTheme } = useTheme();
  const user = useCurrentUser();
  const logout = useAuthStore((state) => state.logout);
  const deleteAccount = useDeleteAccount();
  const simulateErrors = useSettingsStore((state) => state.simulateErrors);
  const setSimulateErrors = useSettingsStore((state) => state.setSimulateErrors);

  // Statistiques : valeurs dérivées exposées par les stores.
  const favoritesCount = useFavoritesCount();
  const myRecipes = useMyRecipes();
  const cookedCount = useJournalCount();
  const averageRating = useAverageRating();
  // Recettes créées, regroupées par catégorie.
  const categoryStats = useMemo(() => toCategoryStats(countByCategory(myRecipes)), [myRecipes]);

  const stats = [
    { label: 'Favoris', value: String(favoritesCount) },
    { label: 'Recettes créées', value: String(myRecipes.length) },
    { label: 'Plats réalisés', value: String(cookedCount) },
    {
      label: 'Note moyenne',
      value: averageRating === null ? '—' : `${String(averageRating).replace('.', ',')} / 5`,
    },
  ];

  function confirmDeleteAccount() {
    Alert.alert(
      'Supprimer mon compte',
      'Votre compte, vos favoris, vos recettes, votre liste de courses et votre carnet seront supprimés de ce téléphone.',
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Supprimer', style: 'destructive', onPress: deleteAccount },
      ],
    );
  }

  const boxStyle = [styles.box, { backgroundColor: colors.surface, borderColor: colors.border }];

  return (
    <AppLayout
      title="Profil"
      headerLeft={
        <IconButton icon="back" accessibilityLabel="Retour" onPress={() => navigation.goBack()} />
      }
    >
      <View style={boxStyle}>
        <AppText variant="title">👤 {user?.name ?? ''}</AppText>
        <AppText color="muted">{user?.email ?? ''}</AppText>
      </View>

      <View style={styles.stats}>
        {stats.map((stat) => (
          <View key={stat.label} style={[boxStyle, styles.stat]}>
            <AppText variant="title" color="primary">
              {stat.value}
            </AppText>
            <AppText variant="caption" color="muted">
              {stat.label}
            </AppText>
          </View>
        ))}
      </View>

      {categoryStats.length > 0 && (
        <View style={boxStyle}>
          <AppText variant="label">Mes recettes par catégorie</AppText>
          {categoryStats.map(({ category, count }) => (
            <View key={category} style={styles.setting}>
              <AppText style={styles.flex}>
                {CATEGORY_META[category].emoji} {CATEGORY_META[category].label}
              </AppText>
              <AppText color="primary">{count}</AppText>
            </View>
          ))}
        </View>
      )}

      <View style={boxStyle}>
        <View style={styles.setting}>
          <AppText style={styles.flex}>🌙 Thème sombre</AppText>
          <Switch value={isDark} onValueChange={toggleTheme} />
        </View>
        <View style={styles.setting}>
          <View style={styles.flex}>
            <AppText>🧪 Simuler des erreurs</AppText>
            <AppText variant="caption" color="muted">
              Réglage de développement : 1 requête sur 3 échoue.
            </AppText>
          </View>
          <Switch value={simulateErrors} onValueChange={setSimulateErrors} />
        </View>
      </View>

      {/* Déconnexion : le store change, le RootNavigator affiche l'espace public. */}
      <Button label="Se déconnecter" variant="secondary" onPress={logout} />
      <Button label="Supprimer mon compte" variant="danger" onPress={confirmDeleteAccount} />
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  box: { gap: spacing.sm, padding: spacing.md, borderRadius: radius.md, borderWidth: 1 },
  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  stat: { width: '48%', alignItems: 'center' },
  setting: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  flex: { flex: 1 },
});
