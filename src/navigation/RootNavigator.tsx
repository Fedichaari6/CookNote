import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useStoresHydrated } from '@/hooks/useStoresHydrated';
import { ProfileScreen } from '@/screens/ProfileScreen';
import { SplashScreen } from '@/screens/SplashScreen';
import { useIsAuthenticated } from '@/store/useAuthStore';
import { AppTabs } from './AppTabs';
import { AuthStack } from './AuthStack';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const hydrated = useStoresHydrated();
  const isAuthenticated = useIsAuthenticated();

  // Tant que la session n'est pas restaurée depuis MMKV, on évite un écran de connexion "fantôme".
  if (!hydrated) {
    return <SplashScreen />;
  }

  // On ne navigue jamais "à la main" après la connexion :
  // quand la session change dans le store, React Navigation change d'espace tout seul.
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isAuthenticated ? (
        <Stack.Group>
          <Stack.Screen name="App" component={AppTabs} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
        </Stack.Group>
      ) : (
        <Stack.Screen name="Auth" component={AuthStack} />
      )}
    </Stack.Navigator>
  );
}
