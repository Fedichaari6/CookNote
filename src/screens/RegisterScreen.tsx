import { useMemo, useState } from 'react';
import { AppText, Button, IconButton } from '@/components/atoms';
import { FormField } from '@/components/molecules';
import { AppLayout } from '@/components/templates';
import type { AuthStackScreenProps } from '@/navigation/types';
import { useAuthStore } from '@/store/useAuthStore';
import { hasErrors, validateRegister, type RegisterValues } from '@/utils/validators';

type Props = AuthStackScreenProps<'Register'>;
type Field = keyof RegisterValues;

const INITIAL_VALUES: RegisterValues = { name: '', email: '', password: '', confirm: '' };
const NOT_TOUCHED: Record<Field, boolean> = {
  name: false,
  email: false,
  password: false,
  confirm: false,
};

export function RegisterScreen({ navigation }: Props) {
  const register = useAuthStore((state) => state.register);
  const isLoading = useAuthStore((state) => state.status === 'loading');

  const [values, setValues] = useState<RegisterValues>(INITIAL_VALUES);
  // Un champ "touché" affiche son erreur dès que l'utilisateur l'a quitté.
  const [touched, setTouched] = useState<Record<Field, boolean>>(NOT_TOUCHED);
  const [emailTaken, setEmailTaken] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  // Les erreurs sont DÉRIVÉES des valeurs : pas de state en double.
  const errors = useMemo(() => validateRegister(values), [values]);

  const setField = (field: Field) => (text: string) => {
    setValues((previous) => ({ ...previous, [field]: text }));
    if (field === 'email') setEmailTaken(null);
  };
  const touch = (field: Field) => () => setTouched((previous) => ({ ...previous, [field]: true }));
  const errorFor = (field: Field): string | undefined => (touched[field] ? errors[field] : undefined);

  async function handleSubmit() {
    setTouched({ name: true, email: true, password: true, confirm: true });
    if (hasErrors(errors)) return;

    const result = await register({
      name: values.name,
      email: values.email,
      password: values.password,
    });
    if (!result.ok && result.field === 'email') {
      setEmailTaken(result.message);
    }
    // Succès : la session est créée, le RootNavigator ouvre l'espace privé.
  }

  return (
    <AppLayout
      title="Inscription"
      headerLeft={
        <IconButton icon="back" accessibilityLabel="Retour" onPress={() => navigation.goBack()} />
      }
    >
      <FormField
        label="Nom"
        value={values.name}
        onChangeText={setField('name')}
        onBlur={touch('name')}
        error={errorFor('name')}
        placeholder="Votre prénom"
      />
      <FormField
        label="Email"
        value={values.email}
        onChangeText={setField('email')}
        onBlur={touch('email')}
        error={emailTaken ?? errorFor('email')}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <FormField
        label="Mot de passe (8 caractères minimum)"
        value={values.password}
        onChangeText={setField('password')}
        onBlur={touch('password')}
        error={errorFor('password')}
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
      <FormField
        label="Confirmation"
        value={values.confirm}
        onChangeText={setField('confirm')}
        onBlur={touch('confirm')}
        error={errorFor('confirm')}
        secureTextEntry={!showPassword}
        autoCapitalize="none"
      />

      <AppText variant="caption" color="muted">
        Votre mot de passe n'est jamais enregistré en clair : seul son hash SHA-256 est stocké.
      </AppText>

      <Button label="Créer mon compte" loading={isLoading} onPress={() => void handleSubmit()} />
    </AppLayout>
  );
}
