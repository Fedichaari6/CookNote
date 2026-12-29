import { useEffect, useMemo, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { Camera } from 'react-native-vision-camera';
import { useBarcodeScannerOutput } from 'react-native-vision-camera-barcode-scanner';
import { radius, spacing } from '@/theme';
import { AppText, IconButton } from '@/components/atoms';

type ScannerOptions = Parameters<typeof useBarcodeScannerOutput>[0];

type QrScannerProps = {
  isActive: boolean;
  onScanned: (value: string) => void;
  onClose: () => void;
  message?: string;
};

// À placer dans CameraPermissionGate (fait par l'écran).
// Scanner de QR codes (VisionCamera v5 + plugin barcode-scanner).
export function QrScanner({ isActive, onScanned, onClose, message }: QrScannerProps) {
  // onBarcodeScanned est appelé à chaque image : on se "verrouille" après la 1re lecture.
  const lockedRef = useRef(false);
  // Référence vers la dernière version du callback (évite de recréer la sortie caméra).
  const onScannedRef = useRef(onScanned);
  onScannedRef.current = onScanned;

  // Quand le parent réactive le scanner (ex. « Scanner à nouveau »), on déverrouille.
  useEffect(() => {
    if (isActive) {
      lockedRef.current = false;
    }
  }, [isActive]);

  const options = useMemo<ScannerOptions>(
    () => ({
      barcodeFormats: ['qr-code'],
      onBarcodeScanned(barcodes) {
        if (lockedRef.current) return;
        const value = barcodes.find((barcode) => barcode.rawValue !== undefined)?.rawValue;
        if (value === undefined) return;
        lockedRef.current = true;
        onScannedRef.current(value);
      },
      onError(error) {
        console.warn('[CookNote] Scanner QR :', error);
      },
    }),
    [],
  );
  const barcodeOutput = useBarcodeScannerOutput(options);

  return (
    <View style={styles.container}>
      <Camera
        style={StyleSheet.absoluteFill}
        device="back"
        isActive={isActive}
        outputs={[barcodeOutput]}
      />
      <View style={styles.topBar}>
        <IconButton icon="close" color="white" accessibilityLabel="Fermer le scanner" onPress={onClose} />
      </View>
      <View style={styles.frame} />
      <View style={styles.messageBox}>
        <AppText color="white" align="center">
          {message ?? 'Visez le QR code d’une recette (cooknote://recipe/…)'}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000', alignItems: 'center', justifyContent: 'center' },
  topBar: { position: 'absolute', top: spacing.xl, left: spacing.md },
  frame: {
    width: 240,
    height: 240,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    borderRadius: radius.lg,
  },
  messageBox: {
    position: 'absolute',
    bottom: spacing.xl,
    left: spacing.md,
    right: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
});
