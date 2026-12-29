import { Pressable, StyleSheet } from 'react-native';
import { radius, useTheme, type ColorName } from '@/theme';
import { Icon, type IconName } from './Icon';

type IconButtonProps = {
  icon: IconName;
  // Obligatoire : un bouton sans texte doit être décrit pour les lecteurs d'écran.
  accessibilityLabel: string;
  onPress: () => void;
  color?: ColorName;
  size?: number;
  filled?: boolean;
  disabled?: boolean;
};

export function IconButton({
  icon,
  accessibilityLabel,
  onPress,
  color = 'text',
  size = 20,
  filled = false,
  disabled = false,
}: IconButtonProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      disabled={disabled}
      hitSlop={8}
      style={({ pressed }) => [
        styles.button,
        { width: size * 2, height: size * 2 },
        filled ? { backgroundColor: colors.primarySoft } : null,
        { opacity: pressed || disabled ? 0.5 : 1 },
      ]}
    >
      <Icon name={icon} size={size} color={color} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.round,
  },
});
