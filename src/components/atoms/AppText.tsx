import { Text, type TextProps } from 'react-native';
import { typography, useTheme, type ColorName, type TextVariant } from '@/theme';

// On garde toutes les props natives de Text et on ajoute les nôtres.
export type AppTextProps = TextProps & {
  variant?: TextVariant;
  color?: ColorName;
  align?: 'left' | 'center' | 'right';
};

export function AppText({
  variant = 'body',
  color = 'text',
  align,
  style,
  ...rest
}: AppTextProps) {
  const { colors } = useTheme();
  return (
    <Text
      style={[
        typography[variant],
        { color: colors[color] },
        align !== undefined ? { textAlign: align } : null,
        style,
      ]}
      {...rest}
    />
  );
}
