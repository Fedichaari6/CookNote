import { ActivityIndicator, Pressable, StyleSheet, type PressableProps } from 'react-native';
import { radius, spacing, useTheme, type ColorName } from '@/theme';
import { AppText } from './AppText';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

// Omit : on réutilise les props de Pressable sauf celles que l'on contrôle.
export type ButtonProps = Omit<PressableProps, 'style' | 'children' | 'onPress'> & {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
};

type VariantStyle = { background: ColorName; text: ColorName; border: ColorName };

// Record : chaque variante doit avoir ses couleurs, sinon erreur TypeScript.
const variantStyles: Record<ButtonVariant, VariantStyle> = {
  primary: { background: 'primary', text: 'white', border: 'primary' },
  secondary: { background: 'surface', text: 'primary', border: 'primary' },
  danger: { background: 'danger', text: 'white', border: 'danger' },
  ghost: { background: 'background', text: 'primary', border: 'background' },
};

const sizePadding: Record<ButtonSize, number> = { sm: 8, md: 12, lg: 16 };

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = true,
  disabled,
  ...rest
}: ButtonProps) {
  const { colors } = useTheme();
  const isDisabled = Boolean(disabled) || loading;
  const v = variantStyles[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        fullWidth ? styles.fullWidth : null,
        {
          backgroundColor: colors[v.background],
          borderColor: colors[v.border],
          paddingVertical: sizePadding[size],
          opacity: pressed || isDisabled ? 0.7 : 1,
        },
      ]}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={colors[v.text]} />
      ) : (
        <AppText variant="label" color={v.text}>
          {label}
        </AppText>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    borderWidth: 1.5,
    paddingHorizontal: spacing.md,
  },
  fullWidth: { alignSelf: 'stretch' },
});
