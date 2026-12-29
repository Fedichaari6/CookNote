import { StyleSheet, TextInput, type TextInputProps } from 'react-native';
import { radius, spacing, useTheme } from '@/theme';

export type InputProps = Omit<TextInputProps, 'style' | 'placeholderTextColor'> & {
  hasError?: boolean;
};

// Champ de saisie contrôlé : la valeur vient toujours d'un state (value / onChangeText).
export function Input({ hasError = false, multiline, ...rest }: InputProps) {
  const { colors } = useTheme();
  return (
    <TextInput
      placeholderTextColor={colors.muted}
      multiline={multiline}
      style={[
        styles.input,
        multiline === true ? styles.multiline : null,
        {
          backgroundColor: colors.surface,
          color: colors.text,
          borderColor: hasError ? colors.danger : colors.border,
        },
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1.5,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    fontSize: 16,
  },
  multiline: { minHeight: 90, textAlignVertical: 'top' },
});
