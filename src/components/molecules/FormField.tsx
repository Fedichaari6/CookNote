import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { spacing } from '@/theme';
import { AppText, Input, type InputProps } from '@/components/atoms';

type FormFieldProps = InputProps & {
  label: string;
  error?: string;
  // Élément affiché à droite du champ (ex. bouton "afficher le mot de passe").
  right?: ReactNode;
};

// Molécule : un libellé + un champ + un message d'erreur.
export function FormField({ label, error, right, ...inputProps }: FormFieldProps) {
  return (
    <View style={styles.field}>
      <AppText variant="label">{label}</AppText>
      <View style={styles.row}>
        <View style={styles.input}>
          <Input hasError={error !== undefined} {...inputProps} />
        </View>
        {right}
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
  field: { gap: spacing.xs },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  input: { flex: 1 },
});
