import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { AppText } from '@/components/atoms';
import { spacing, useTheme } from '@/theme';

// Écran de chargement JavaScript affiché pendant la réhydratation des stores.
// (Remplacé par le bootsplash natif en partie 5.)
export function SplashScreen() {
  const { colors } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.primary }]}>
      <AppText style={styles.logo}>🍳</AppText>
      <AppText variant="title" color="white">
        CookNote
      </AppText>
      <ActivityIndicator color={colors.white} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.md },
  logo: { fontSize: 64, lineHeight: 76 },
});
