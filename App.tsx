import { useState } from 'react';
import { StyleSheet, Switch, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppText, Badge, Button, Chip } from '@/components/atoms';
import { FormField, RatingStars, SearchBar, SegmentedControl, Stepper } from '@/components/molecules';
import { StatusView } from '@/components/organisms';
import { AppLayout } from '@/components/templates';
import { spacing, ThemeProvider, useTheme } from '@/theme';
import type { Rating } from '@/types';

// Partie 1 : écran de démonstration du design system (remplacé par la navigation en partie 2).
function DesignSystemDemo() {
  const { isDark, toggleTheme } = useTheme();
  const [search, setSearch] = useState('');
  const [segment, setSegment] = useState<'a' | 'b'>('a');
  const [servings, setServings] = useState(2);
  const [rating, setRating] = useState<Rating>(4);

  return (
    <AppLayout title="CookNote · Design system">
      <View style={styles.row}>
        <AppText style={styles.flex}>🌙 Thème sombre (persisté dans MMKV)</AppText>
        <Switch value={isDark} onValueChange={toggleTheme} />
      </View>
      <AppText variant="title">Titre</AppText>
      <AppText color="muted">Texte secondaire</AppText>
      <View style={styles.row}>
        <Badge label="Facile" tone="secondary" />
        <Chip label="≤ 30 min" selected onPress={() => undefined} />
      </View>
      <SearchBar value={search} onChangeText={setSearch} />
      <SegmentedControl
        options={[
          { value: 'a', label: 'Favoris' },
          { value: 'b', label: 'Créées par moi' },
        ]}
        value={segment}
        onChange={setSegment}
      />
      <Stepper label="Personnes" value={servings} min={1} max={8} onChange={setServings} />
      <RatingStars value={rating} onChange={setRating} />
      <FormField label="Email" placeholder="exemple@mail.com" error="Exemple de message d'erreur" />
      <Button label="Bouton principal" onPress={() => undefined} />
      <Button label="Bouton secondaire" variant="secondary" onPress={() => undefined} />
      <StatusView kind="error" message="Exemple d'état d'erreur" onRetry={() => undefined} />
    </AppLayout>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <DesignSystemDemo />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  flex: { flex: 1 },
});
