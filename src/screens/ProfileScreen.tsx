import { StyleSheet, Switch, View } from 'react-native';
import { AppText, Button, IconButton } from '@/components/atoms';
import { AppLayout } from '@/components/templates';
import type { RootStackScreenProps } from '@/navigation/types';
import { useAuthStore, useCurrentUser } from '@/store/useAuthStore';
import { useSettingsStore } from '@/store/useSettingsStore';
import { radius, spacing, useTheme } from '@/theme';

type Props = RootStackScreenProps<'Profile'>;

export function ProfileScreen({ navigation }: Props) {
  const { colors, isDark, toggleTheme } = useTheme();
  const user = useCurrentUser();
  const logout = useAuthStore((state) => state.logout);
  const simulateErrors = useSettingsStore((state) => state.simulateErrors);
  const setSimulateErrors = useSettingsStore((state) => state.setSimulateErrors);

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
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  box: { gap: spacing.sm, padding: spacing.md, borderRadius: radius.md, borderWidth: 1 },
  setting: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  flex: { flex: 1 },
});
