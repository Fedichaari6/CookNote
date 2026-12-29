import { StyleSheet, View } from 'react-native';
import { spacing } from '@/theme';
import type { IngredientDraft } from '@/utils/validators';
import { AppText, IconButton, Input } from '@/components/atoms';

type IngredientRowProps = {
  row: IngredientDraft;
  error?: string;
  canRemove: boolean;
  onChange: (key: string, changes: Partial<Omit<IngredientDraft, 'key'>>) => void;
  onRemove: (key: string) => void;
};

// Une ligne du formulaire : nom + quantité + unité + bouton supprimer.
export function IngredientRow({ row, error, canRemove, onChange, onRemove }: IngredientRowProps) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.name}>
          <Input
            value={row.name}
            placeholder="Ingrédient"
            onChangeText={(name) => onChange(row.key, { name })}
          />
        </View>
        <View style={styles.quantity}>
          <Input
            value={row.quantity}
            placeholder="Qté"
            keyboardType="decimal-pad"
            hasError={error !== undefined}
            onChangeText={(quantity) => onChange(row.key, { quantity })}
          />
        </View>
        <View style={styles.unit}>
          <Input
            value={row.unit}
            placeholder="Unité"
            onChangeText={(unit) => onChange(row.key, { unit })}
          />
        </View>
        <IconButton
          icon="trash"
          size={16}
          accessibilityLabel="Supprimer l'ingrédient"
          disabled={!canRemove}
          onPress={() => onRemove(row.key)}
        />
      </View>
      {error !== undefined && (
        <AppText variant="caption" color="danger">
          {error}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 2 },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  name: { flex: 3 },
  quantity: { flex: 1.4 },
  unit: { flex: 1.6 },
});
