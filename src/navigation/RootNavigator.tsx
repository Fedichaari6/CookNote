import { useEffect } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BootSplash from 'react-native-bootsplash';
import { useStoresHydrated } from '@/hooks/useStoresHydrated';
import { ProfileScreen } from '@/screens/ProfileScreen';
import { useIsAuthenticated } from '@/store/useAuthStore';
import { AppTabs } from './AppTabs';
import { AuthStack } from './AuthStack';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const hydrated = useStoresHydrated();
  const isAuthenticated = useIsAuthenticated();

  // Le splash natif reste affiché tant que les stores ne sont pas restaurés depuis MMKV.
  useEffect(() => {
    if (hydrated) {
      void BootSplash.hide({ fade: true });
    }
  }, [hydrated]);

  if (!hydrated) {
    return null; // le splash natif est toujours visible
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
