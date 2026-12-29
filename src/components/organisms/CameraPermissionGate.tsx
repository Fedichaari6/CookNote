import { useEffect, useState, type ReactNode } from 'react';
import { ActivityIndicator, Linking, StyleSheet, View } from 'react-native';
import { useCameraPermission } from 'react-native-vision-camera';
import { spacing, useTheme } from '@/theme';
import { AppText, Button } from '@/components/atoms';

type CameraPermissionGateProps = {
  children: ReactNode;
  onClose: () => void;
};

// Affiche la caméra seulement si la permission est accordée.
// En cas de refus : message clair + lien vers les réglages du téléphone.
export function CameraPermissionGate({ children, onClose }: CameraPermissionGateProps) {
  const { colors } = useTheme();
  const { hasPermission, requestPermission } = useCameraPermission();
  const [asked, setAsked] = useState(false);

  useEffect(() => {
    if (!hasPermission) {
      requestPermission()
        .catch(() => false)
        .finally(() => setAsked(true));
    }
  }, [hasPermission, requestPermission]);

  if (hasPermission) {
    return <>{children}</>;
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {!asked ? (
        <ActivityIndicator size="large" color={colors.primary} />
      ) : (
        <>
          <AppText variant="subtitle" align="center">
            Accès à la caméra refusé
          </AppText>
          <AppText color="muted" align="center">
            CookNote utilise la caméra pour photographier vos plats et scanner les QR codes des
            recettes. Autorisez l'accès dans les réglages du téléphone.
          </AppText>
          <Button label="Ouvrir les réglages" onPress={() => void Linking.openSettings()} />
          <Button label="Réessayer" variant="secondary" onPress={() => void requestPermission()} />
        </>
      )}
      <Button label="Fermer" variant="ghost" onPress={onClose} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', gap: spacing.md, padding: spacing.lg },
});
