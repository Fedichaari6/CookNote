import { StyleSheet, View } from 'react-native';
import { spacing } from '@/theme';

// Espace vertical entre deux éléments d'une liste (ItemSeparatorComponent).
export function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  separator: { height: spacing.sm },
});
