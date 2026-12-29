import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { spacing, useTheme } from '@/theme';
import { AppText, Button, Icon, type IconName } from '@/components/atoms';

// Union discriminée : selon "kind", des props différentes sont obligatoires.
// Exemple : l'état "error" exige onRetry (bouton Réessayer).
type StatusViewProps =
  | { kind: 'loading'; message?: string }
  | { kind: 'empty'; message: string; icon?: IconName }
  | { kind: 'error'; message: string; onRetry: () => void };

export function StatusView(props: StatusViewProps) {
  const { colors } = useTheme();

  if (props.kind === 'loading') {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={colors.primary} />
        <AppText color="muted">{props.message ?? 'Chargement…'}</AppText>
      </View>
    );
  }

  if (props.kind === 'empty') {
    return (
      <View style={styles.container}>
        <Icon name={props.icon ?? 'recipe'} size={40} />
        <AppText color="muted" align="center">
          {props.message}
        </AppText>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppText color="danger" align="center">
        {props.message}
      </AppText>
      <Button label="Réessayer" variant="secondary" fullWidth={false} onPress={props.onRetry} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.md,
  },
});
