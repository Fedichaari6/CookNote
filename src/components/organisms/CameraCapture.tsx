import { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { Camera, usePhotoOutput } from 'react-native-vision-camera';
import { spacing } from '@/theme';
import { CaptureButton, IconButton } from '@/components/atoms';

type CameraCaptureProps = {
  // false quand l'écran n'est plus affiché : la caméra s'arrête (batterie).
  isActive: boolean;
  // Reçoit le chemin du fichier photo (sans le préfixe file://).
  onCaptured: (filePath: string) => Promise<void>;
  onClose: () => void;
};

// À placer dans CameraPermissionGate (fait par l'écran).
// Caméra plein écran (VisionCamera v5) : la sortie photo est passée via "outputs".
export function CameraCapture({ isActive, onCaptured, onClose }: CameraCaptureProps) {
  const photoOutput = usePhotoOutput();
  const [busy, setBusy] = useState(false);

  async function handleCapture() {
    if (busy) return;
    setBusy(true);
    try {
      const { filePath } = await photoOutput.capturePhotoToFile({}, {});
      await onCaptured(filePath);
    } catch (error) {
      Alert.alert('Photo', error instanceof Error ? error.message : 'Impossible de prendre la photo.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={styles.container}>
      <Camera
        style={StyleSheet.absoluteFill}
        device="back"
        isActive={isActive}
        outputs={[photoOutput]}
      />
      <View style={styles.topBar}>
        <IconButton icon="close" color="white" accessibilityLabel="Fermer la caméra" onPress={onClose} />
      </View>
      <View style={styles.bottomBar}>
        <CaptureButton
          accessibilityLabel="Prendre une photo"
          busy={busy}
          onPress={() => void handleCapture()}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  topBar: { position: 'absolute', top: spacing.xl, left: spacing.md },
  bottomBar: { position: 'absolute', bottom: spacing.xl, left: 0, right: 0, alignItems: 'center' },
});
