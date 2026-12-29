import { StyleSheet, View } from 'react-native';
import { spacing } from '@/theme';
import { Icon, IconButton, Input } from '@/components/atoms';

type SearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
};

export function SearchBar({ value, onChangeText, placeholder = 'Rechercher…' }: SearchBarProps) {
  return (
    <View style={styles.row}>
      <Icon name="search" size={18} />
      <View style={styles.input}>
        <Input
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          autoCorrect={false}
          returnKeyType="search"
        />
      </View>
      {value.length > 0 && (
        <IconButton
          icon="close"
          size={14}
          accessibilityLabel="Effacer la recherche"
          onPress={() => onChangeText('')}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  input: { flex: 1 },
});
