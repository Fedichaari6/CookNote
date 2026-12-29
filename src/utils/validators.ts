import type { Category, Difficulty, Rating, RecipeInput } from '@/types';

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

/* ---------- Formulaire recette ---------- */

// Dans le formulaire, les nombres sont saisis comme du texte.
export type IngredientDraft = { key: string; name: string; quantity: string; unit: string };
export type StepDraft = { key: string; text: string };

export type RecipeFormValues = {
  title: string;
  category: Category;
  difficulty: Difficulty;
  durationMin: string;
  servings: number;
  image: string | null;
  ingredients: IngredientDraft[];
  steps: StepDraft[];
};

export type RecipeFormErrors = {
  title?: string;
  durationMin?: string;
  ingredients?: string;
  steps?: string;
  // Erreurs ligne par ligne, indexées par la clé de la ligne.
  ingredientRows: Record<string, string>;
  stepRows: Record<string, string>;
};

export type RecipeValidation =
  | { ok: true; value: RecipeInput }
  | { ok: false; errors: RecipeFormErrors };

// Accepte "1,5" comme "1.5".
export const parseNumber = (text: string): number => Number(text.replace(',', '.').trim());

export function validateRecipeForm(values: RecipeFormValues): RecipeValidation {
  const errors: RecipeFormErrors = { ingredientRows: {}, stepRows: {} };

  if (values.title.trim().length < 3) {
    errors.title = 'Le titre doit contenir au moins 3 caractères.';
  }

  const duration = parseNumber(values.durationMin);
  if (!Number.isInteger(duration) || duration <= 0) {
    errors.durationMin = 'La durée doit être un nombre entier de minutes supérieur à 0.';
  }

  const filledIngredients = values.ingredients.filter((row) => row.name.trim().length > 0);
  if (filledIngredients.length === 0) {
    errors.ingredients = 'Ajoutez au moins 1 ingrédient.';
  }
  for (const row of filledIngredients) {
    const quantity = parseNumber(row.quantity);
    if (!Number.isFinite(quantity) || quantity <= 0) {
      errors.ingredientRows[row.key] = 'Quantité numérique > 0 obligatoire.';
    }
  }

  const filledSteps = values.steps.filter((step) => step.text.trim().length > 0);
  if (filledSteps.length === 0) {
    errors.steps = 'Ajoutez au moins 1 étape.';
  }

  const isValid =
    errors.title === undefined &&
    errors.durationMin === undefined &&
    errors.ingredients === undefined &&
    errors.steps === undefined &&
    Object.keys(errors.ingredientRows).length === 0;

  if (!isValid) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: {
      title: values.title.trim(),
      category: values.category,
      difficulty: values.difficulty,
      durationMin: duration,
      servings: values.servings,
      image: values.image,
      ingredients: filledIngredients.map((row) => ({
        name: row.name.trim(),
        quantity: parseNumber(row.quantity),
        unit: row.unit.trim(),
      })),
      steps: filledSteps.map((step) => step.text.trim()),
    },
  };
}

/* ---------- Carnet ---------- */

const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export function validateIsoDate(date: string): string | undefined {
  if (!ISO_DATE_REGEX.test(date)) return 'Format attendu : AAAA-MM-JJ.';
  // On construit la date en UTC puis on la relit : "2026-02-31" devient "2026-03-03".
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) {
    return "Cette date n'existe pas.";
  }
  return undefined;
}

export type JournalFormValues = {
  recipeId: string | null;
  date: string;
  rating: Rating | null;
};

export function validateJournalForm(
  values: JournalFormValues,
): FieldErrors<keyof JournalFormValues> {
  return {
    recipeId: values.recipeId === null ? 'Choisissez ou scannez une recette.' : undefined,
    date: validateIsoDate(values.date),
    rating: values.rating === null ? 'Donnez une note de 1 à 5.' : undefined,
  };
}

// Date du jour au format AAAA-MM-JJ (heure locale).
export function todayIsoDate(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}
