import { Text } from 'react-native';
import { useTheme, type ColorName } from '@/theme';

// Icônes sous forme d'emojis/symboles : aucune bibliothèque d'icônes à installer.
const ICONS = {
  back: '←',
  home: '🏠',
  search: '🔍',
  heart: '❤️',
  heartOutline: '🤍',
  cart: '🛒',
  book: '📒',
  user: '👤',
  plus: '＋',
  minus: '－',
  trash: '🗑️',
  camera: '📷',
  image: '🖼️',
  qr: '🔳',
  close: '✕',
  check: '✓',
  clock: '⏱️',
  chef: '👨‍🍳',
  dice: '🎲',
  edit: '✏️',
  recipe: '🍽️',
  star: '★',
  eye: '👁️',
  logout: '🚪',
} as const;

export type IconName = keyof typeof ICONS;

type IconProps = {
  name: IconName;
  size?: number;
  color?: ColorName;
};

export function Icon({ name, size = 20, color = 'text' }: IconProps) {
  const { colors } = useTheme();
  return (
    <Text
      accessible={false}
      style={{ fontSize: size, lineHeight: size * 1.25, color: colors[color] }}
    >
      {ICONS[name]}
    </Text>
  );
}
