import { useIsFocused } from '@react-navigation/native';
import { CameraCapture, CameraPermissionGate } from '@/components/organisms';
import type { JournalStackScreenProps } from '@/navigation/types';
import { persistPhoto, toFileUri } from '@/services/media';

type Props = JournalStackScreenProps<'JournalCamera'>;

// Photographie un plat réalisé puis revient à la nouvelle entrée du carnet.
export function JournalCameraScreen({ navigation }: Props) {
  const isFocused = useIsFocused();

  async function handleCaptured(filePath: string) {
    const photoUri = await persistPhoto(toFileUri(filePath), 'journal');
    navigation.popTo('JournalNew', { photoUri }, { merge: true });
  }

  return (
    <CameraPermissionGate onClose={() => navigation.goBack()}>
      <CameraCapture
        isActive={isFocused}
        onCaptured={handleCaptured}
        onClose={() => navigation.goBack()}
      />
    </CameraPermissionGate>
  );
}
