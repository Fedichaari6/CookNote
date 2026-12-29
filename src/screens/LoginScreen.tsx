import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, Button, IconButton } from '@/components/atoms';
import { FormField } from '@/components/molecules';
import { AppLayout } from '@/components/templates';
import type { AuthStackScreenProps } from '@/navigation/types';
import { useAuthStore } from '@/store/useAuthStore';
import { spacing } from '@/theme';

type Props = AuthStackScreenProps<'Login'>;

export function LoginScreen({ navigation }: Props) {
  const login = useAuthStore((state) => state.login);
  const isLoading = useAuthStore((state) => state.status === 'loading');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLogin() {
    setError(null);
    const result = await login(email, password);
    // Succès : pas de navigate() ! Le RootNavigator affiche l'espace privé tout seul.
    if (!result.ok) {
      setError(result.message);
    }
  }

  return (
    <AppLayout title="Connexion">
      <View style={styles.hero}>
        <AppText style={styles.logo}>🍳</AppText>
        <AppText variant="title" align="center">
          CookNote
        </AppText>
        <AppText color="muted" align="center">
          Recettes, liste de courses et carnet de cuisine.
        </AppText>
      </View>

      <FormField
        label="Email"
        value={email}
        onChangeText={setEmail}
        placeholder="exemple@mail.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
      />
      <FormField
        label="Mot de passe"
        value={password}
        onChangeText={setPassword}
        placeholder="••••••••"
        secureTextEntry={!showPassword}
        autoCapitalize="none"
        right={
          <IconButton
            icon="eye"
            filled={showPassword}
            accessibilityLabel={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
            onPress={() => setShowPassword((visible) => !visible)}
          />
        }
      />

      {error !== null && (
        <AppText color="danger" align="center">
          {error}
        </AppText>
      )}

      <Button label="Se connecter" loading={isLoading} onPress={() => void handleLogin()} />
      <Button
        label="Pas encore de compte ? S'inscrire"
        variant="ghost"
        onPress={() => navigation.navigate('Register')}
      />
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', gap: spacing.xs, marginVertical: spacing.lg },
  logo: { fontSize: 56, lineHeight: 68 },
});
