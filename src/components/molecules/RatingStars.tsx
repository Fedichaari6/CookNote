import { Pressable, StyleSheet, View } from 'react-native';
import type { Rating } from '@/types';
import { Icon } from '@/components/atoms';

const STARS: readonly Rating[] = [1, 2, 3, 4, 5];

type RatingStarsProps = {
  value: number;
  // Sans onChange, les étoiles sont en lecture seule.
  onChange?: (rating: Rating) => void;
  size?: number;
};

export function RatingStars({ value, onChange, size = 22 }: RatingStarsProps) {
  return (
    <View style={styles.row}>
      {STARS.map((star) => {
        const icon = <Icon name="star" size={size} color={star <= value ? 'warning' : 'border'} />;
        if (onChange === undefined) {
          return <View key={star}>{icon}</View>;
        }
        return (
          <Pressable
            key={star}
            accessibilityRole="button"
            accessibilityLabel={`Note ${star} sur 5`}
            hitSlop={4}
            onPress={() => onChange(star)}
          >
            {icon}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 4 },
});
