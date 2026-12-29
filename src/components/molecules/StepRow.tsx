import { StyleSheet, View } from 'react-native';
import { spacing } from '@/theme';
import type { StepDraft } from '@/utils/validators';
import { AppText, IconButton, Input } from '@/components/atoms';

type StepRowProps = {
  row: StepDraft;
  index: number;
  canRemove: boolean;
  onChange: (key: string, text: string) => void;
  onRemove: (key: string) => void;
};

export function StepRow({ row, index, canRemove, onChange, onRemove }: StepRowProps) {
  return (
    <View style={styles.row}>
      <AppText variant="label" color="primary" style={styles.number}>
        {index + 1}.
      </AppText>
      <View style={styles.input}>
        <Input
          value={row.text}
          placeholder="Décrire l'étape"
          multiline
          onChangeText={(text) => onChange(row.key, text)}
        />
      </View>
      <IconButton
        icon="trash"
        size={16}
        accessibilityLabel={`Supprimer l'étape ${index + 1}`}
        disabled={!canRemove}
        onPress={() => onRemove(row.key)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.xs },
  number: { width: 24, paddingTop: 12 },
  input: { flex: 1 },
});
