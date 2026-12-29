import { Pressable, StyleSheet, View } from 'react-native';
import { radius, useTheme } from '@/theme';
import { AppText } from '@/components/atoms';

export type SegmentOption<T extends string> = { value: T; label: string };

type SegmentedControlProps<T extends string> = {
  options: readonly SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
};

// Composant générique : T est déduit des valeurs passées ('favorites' | 'mine'...).
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
}: SegmentedControlProps<T>) {
  const { colors } = useTheme();
  return (
    <View style={[styles.container, { borderColor: colors.primary }]}>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            onPress={() => onChange(option.value)}
            style={[styles.segment, selected ? { backgroundColor: colors.primary } : null]}
          >
            <AppText variant="label" color={selected ? 'white' : 'primary'}>
              {option.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderWidth: 1.5,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  segment: { flex: 1, alignItems: 'center', paddingVertical: 10 },
});
