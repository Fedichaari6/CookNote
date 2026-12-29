// Dictionnaire d'erreurs : une clé par champ, absente si le champ est valide.
export type FieldErrors<K extends string> = Partial<Record<K, string>>;

export const hasErrors = <K extends string>(errors: FieldErrors<K>): boolean =>
  Object.values(errors).some((message) => message !== undefined);

/* ---------- Authentification ---------- */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PASSWORD_MIN_LENGTH = 8;

export function validateName(name: string): string | undefined {
  if (name.trim().length < 2) return 'Le nom doit contenir au moins 2 caractères.';
  return undefined;
}

export function validateEmail(email: string): string | undefined {
  if (email.trim().length === 0) return "L'email est obligatoire.";
  if (!EMAIL_REGEX.test(email.trim())) return "L'email n'est pas valide.";
  return undefined;
}

export function validatePassword(password: string): string | undefined {
  if (password.length < PASSWORD_MIN_LENGTH) {
    return `Le mot de passe doit contenir au moins ${PASSWORD_MIN_LENGTH} caractères.`;
  }
  return undefined;
}

export type RegisterValues = {
  name: string;
  email: string;
  password: string;
  confirm: string;
};

// Validation champ par champ du formulaire d'inscription.
export function validateRegister(values: RegisterValues): FieldErrors<keyof RegisterValues> {
  return {
    name: validateName(values.name),
    email: validateEmail(values.email),
    password: validatePassword(values.password),
    confirm:
      values.confirm.length === 0
        ? 'Confirmez le mot de passe.'
        : values.confirm !== values.password
          ? 'Les mots de passe ne correspondent pas.'
          : undefined,
  };
}
