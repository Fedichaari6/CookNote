import { StyleSheet, View } from 'react-native';
import { radius, spacing, useTheme, type ColorName } from '@/theme';
import { AppText } from './AppText';

type BadgeProps = {
  label: string;
  tone?: ColorName;
};

export function Badge({ label, tone = 'primary' }: BadgeProps) {
  const { colors } = useTheme();
  return (
    <View style={[styles.badge, { borderColor: colors[tone] }]}>
      <AppText variant="caption" color={tone}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: radius.round,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
});
