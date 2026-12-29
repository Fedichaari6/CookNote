import { useMemo } from 'react';
import { DarkTheme, DefaultTheme, NavigationContainer, type Theme } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from '@/navigation/RootNavigator';
import { useCurrentUserId } from '@/store/useAuthStore';
import { ThemeProvider, useTheme } from '@/theme';

// NavigationContainer utilise les couleurs de notre thème (clair / sombre).
function ThemedNavigation() {
  const { colors, isDark } = useTheme();
  const navigationTheme = useMemo<Theme>(() => {
    const base = isDark ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: colors.primary,
        background: colors.background,
        card: colors.surface,
        text: colors.text,
        border: colors.border,
      },
    };
  }, [colors, isDark]);

  return (
    <NavigationContainer theme={navigationTheme}>
      <RootNavigator />
    </NavigationContainer>
  );
}

export default function App() {
  // Le thème est propre à chaque utilisateur connecté.
  // key : quand l'utilisateur change, le ThemeProvider est recréé et relit SA clé MMKV.
  const userId = useCurrentUserId();
  return (
    <SafeAreaProvider>
      <ThemeProvider key={userId ?? 'guest'} userId={userId}>
        <ThemedNavigation />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
