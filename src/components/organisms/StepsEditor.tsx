import { StyleSheet, View } from 'react-native';
import { spacing } from '@/theme';
import type { StepDraft } from '@/utils/validators';
import { AppText, Button } from '@/components/atoms';
import { StepRow } from '@/components/molecules';

type StepsEditorProps = {
  rows: readonly StepDraft[];
  error?: string;
  onChangeRow: (key: string, text: string) => void;
  onAddRow: () => void;
  onRemoveRow: (key: string) => void;
};

// Liste dynamique : ajouter / supprimer une étape.
export function StepsEditor({ rows, error, onChangeRow, onAddRow, onRemoveRow }: StepsEditorProps) {
  return (
    <View style={styles.container}>
      <AppText variant="subtitle">Étapes</AppText>
      {rows.map((row, index) => (
        <StepRow
          key={row.key}
          row={row}
          index={index}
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
      <Button label="+ Ajouter une étape" variant="ghost" size="sm" onPress={onAddRow} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm },
});
