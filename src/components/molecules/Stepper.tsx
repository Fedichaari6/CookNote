import { StyleSheet, View } from 'react-native';
import { radius, spacing, useTheme } from '@/theme';
import { AppText, IconButton } from '@/components/atoms';

type StepperProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
};

// Sélecteur numérique − valeur + (ex. nombre de personnes de 1 à 8).
export function Stepper({ label, value, min, max, onChange }: StepperProps) {
  const { colors } = useTheme();
  return (
    <View style={styles.row}>
      <AppText variant="label">{label}</AppText>
      <View style={[styles.controls, { borderColor: colors.border }]}>
        <IconButton
          icon="minus"
          size={16}
          accessibilityLabel={`Diminuer ${label}`}
          disabled={value <= min}
          onPress={() => onChange(Math.max(min, value - 1))}
        />
        <AppText variant="subtitle" style={styles.value}>
          {value}
        </AppText>
        <IconButton
          icon="plus"
          size={16}
          accessibilityLabel={`Augmenter ${label}`}
          disabled={value >= max}
          onPress={() => onChange(Math.min(max, value + 1))}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radius.round,
    paddingHorizontal: spacing.xs,
  },
  value: { minWidth: 32, textAlign: 'center' },
});
