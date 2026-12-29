import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { spacing, useTheme } from '@/theme';
import { Header } from '@/components/organisms/Header';

export type AppLayoutProps = {
  children: ReactNode;
  // Sans title, le Header n'est pas affiché.
  title?: string;
  headerLeft?: ReactNode;
  headerRight?: ReactNode;
  // false pour un écran qui contient une FlatList / SectionList (pas de listes imbriquées).
  scrollable?: boolean;
  // Dans les onglets, la barre d'onglets protège déjà le bas : safeEdges={['top']}.
  safeEdges?: readonly Edge[];
  keyboardOffset?: number;
};

// Template : structure commune à tous les écrans.
// SafeAreaView > StatusBar > Header > KeyboardAvoidingView > ScrollView (ou View) > children
export function AppLayout({
  children,
  title,
  headerLeft,
  headerRight,
  scrollable = true,
  safeEdges = ['top', 'bottom'],
  keyboardOffset = 0,
}: AppLayoutProps) {
  const { colors, isDark } = useTheme();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={safeEdges}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      {title !== undefined && <Header title={title} left={headerLeft} right={headerRight} />}
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={keyboardOffset}
      >
        {scrollable ? (
          <ScrollView
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
          >
            {children}
          </ScrollView>
        ) : (
          <View style={[styles.flex, styles.content]}>{children}</View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  // flexGrow (et non flex) : le contenu peut dépasser l'écran et défiler.
  content: { flexGrow: 1, padding: spacing.md, gap: spacing.md },
});
