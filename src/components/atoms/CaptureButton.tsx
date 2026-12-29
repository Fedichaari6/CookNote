import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@/theme';

type CaptureButtonProps = {
  accessibilityLabel: string;
  onPress: () => void;
  busy?: boolean;
};

// Gros bouton rond de prise de photo.
export function CaptureButton({ accessibilityLabel, onPress, busy = false }: CaptureButtonProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ busy }}
      disabled={busy}
      onPress={onPress}
      style={({ pressed }) => [styles.outer, { opacity: pressed ? 0.7 : 1 }]}
    >
      <View style={[styles.inner, { backgroundColor: colors.white }]}>
        {busy && <ActivityIndicator color={colors.primary} />}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  outer: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 4,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
