import { Pressable, StyleSheet, View } from 'react-native';
import type { ShoppingItem } from '@/types';
import { radius, spacing, useTheme } from '@/theme';
import { formatQuantity } from '@/utils/scaleQuantity';
import { AppText, Icon } from '@/components/atoms';

type ShoppingItemRowProps = {
  item: ShoppingItem;
  onToggle: (id: ShoppingItem['id']) => void;
};

export function ShoppingItemRow({ item, onToggle }: ShoppingItemRowProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: item.checked }}
      onPress={() => onToggle(item.id)}
      style={[styles.row, { backgroundColor: colors.surface, borderColor: colors.border }]}
    >
      <View
        style={[
          styles.box,
          {
            borderColor: item.checked ? colors.success : colors.border,
            backgroundColor: item.checked ? colors.success : colors.surface,
          },
        ]}
      >
        {item.checked && <Icon name="check" size={14} color="white" />}
      </View>
      <AppText
        style={[styles.name, item.checked ? styles.checked : null]}
        color={item.checked ? 'muted' : 'text'}
      >
        {item.name}
      </AppText>
      <AppText variant="caption" color="muted">
        {formatQuantity(item.quantity)} {item.unit}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
  },
  box: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { flex: 1 },
  checked: { textDecorationLine: 'line-through' },
});
