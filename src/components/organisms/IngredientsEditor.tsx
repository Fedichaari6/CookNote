import { StyleSheet, View } from 'react-native';
import { spacing } from '@/theme';
import type { IngredientDraft } from '@/utils/validators';
import { AppText, Button } from '@/components/atoms';
import { IngredientRow } from '@/components/molecules';

type IngredientsEditorProps = {
  rows: readonly IngredientDraft[];
  error?: string;
  rowErrors: Record<string, string>;
  onChangeRow: (key: string, changes: Partial<Omit<IngredientDraft, 'key'>>) => void;
  onAddRow: () => void;
  onRemoveRow: (key: string) => void;
};

// Liste dynamique : ajouter / supprimer une ligne d'ingrédient.
export function IngredientsEditor({
  rows,
  error,
  rowErrors,
  onChangeRow,
  onAddRow,
  onRemoveRow,
}: IngredientsEditorProps) {
  return (
    <View style={styles.container}>
      <AppText variant="subtitle">Ingrédients</AppText>
      {rows.map((row) => (
        <IngredientRow
          key={row.key}
          row={row}
          error={rowErrors[row.key]}
          canRemove={rows.length > 1}
          onChange={onChangeRow}
          onRemove={onRemoveRow}
        />
      ))}
      {error !== undefined && (
        <AppText variant="caption" color="danger">
          {error}
        </AppText>
      )}
      <Button label="+ Ajouter un ingrédient" variant="ghost" size="sm" onPress={onAddRow} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm },
});
