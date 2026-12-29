import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { JournalCameraScreen } from '@/screens/JournalCameraScreen';
import { JournalDetailScreen } from '@/screens/JournalDetailScreen';
import { JournalNewScreen } from '@/screens/JournalNewScreen';
import { JournalScreen } from '@/screens/JournalScreen';
import { ScanQrScreen } from '@/screens/ScanQrScreen';
import type { JournalStackParamList } from './types';

const Stack = createNativeStackNavigator<JournalStackParamList>();

// Onglet Carnet : Carnet -> Nouvelle entrée -> Détail entrée.
// Le scan QR s'ouvre en modale, la caméra en plein écran.
export function JournalStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Journal" component={JournalScreen} />
      <Stack.Screen name="JournalNew" component={JournalNewScreen} />
      <Stack.Screen name="JournalDetail" component={JournalDetailScreen} />
      <Stack.Screen
        name="JournalCamera"
        component={JournalCameraScreen}
        options={{ presentation: 'fullScreenModal' }}
      />
      <Stack.Screen name="ScanQr" component={ScanQrScreen} options={{ presentation: 'modal' }} />
    </Stack.Navigator>
  );
}
