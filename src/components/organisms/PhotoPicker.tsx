import { Image, StyleSheet, View } from 'react-native';
import { radius, spacing, useTheme } from '@/theme';
import { AppText, Button, Icon } from '@/components/atoms';

type PhotoPickerProps = {
  uri: string | null;
  busy?: boolean;
  onTakePhoto: () => void;
  onPickFromGallery: () => void;
  onRemove?: () => void;
};

// Aperçu de la photo + choix de la source (caméra ou galerie).
export function PhotoPicker({ uri, busy = false, onTakePhoto, onPickFromGallery, onRemove }: PhotoPickerProps) {
  const { colors } = useTheme();
  return (
    <View style={styles.container}>
      <AppText variant="subtitle">Photo</AppText>
      {uri !== null ? (
        <Image source={{ uri }} style={styles.preview} resizeMode="cover" />
      ) : (
        <View style={[styles.preview, styles.empty, { backgroundColor: colors.primarySoft }]}>
          <Icon name="camera" size={32} />
          <AppText variant="caption" color="muted">
            Aucune photo
          </AppText>
        </View>
      )}
      <View style={styles.buttons}>
        <View style={styles.button}>
          <Button label="📷 Caméra" variant="secondary" size="sm" disabled={busy} onPress={onTakePhoto} />
        </View>
        <View style={styles.button}>
          <Button
            label="🖼️ Galerie"
            variant="secondary"
            size="sm"
            loading={busy}
            onPress={onPickFromGallery}
          />
        </View>
      </View>
      {uri !== null && onRemove !== undefined && (
        <Button label="Retirer la photo" variant="ghost" size="sm" onPress={onRemove} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm },
  preview: { width: '100%', height: 180, borderRadius: radius.md },
  empty: { alignItems: 'center', justifyContent: 'center', gap: spacing.xs },
  buttons: { flexDirection: 'row', gap: spacing.sm },
  button: { flex: 1 },
});
