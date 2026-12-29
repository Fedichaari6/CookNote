import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { spacing, useTheme } from '@/theme';
import { AppText } from '@/components/atoms';

type HeaderProps = {
  title: string;
  left?: ReactNode;
  right?: ReactNode;
};

// En-tête commun : côtés de largeur fixe pour garder le titre centré.
export function Header({ title, left, right }: HeaderProps) {
  const { colors } = useTheme();
  return (
    <View
      style={[
        styles.header,
        { backgroundColor: colors.surface, borderBottomColor: colors.border },
      ]}
    >
      <View style={styles.side}>{left}</View>
      <AppText variant="subtitle" numberOfLines={1} style={styles.title}>
        {title}
      </AppText>
      <View style={[styles.side, styles.right]}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  side: { width: 56, flexDirection: 'row' },
  right: { justifyContent: 'flex-end' },
  title: { flex: 1, textAlign: 'center' },
});
