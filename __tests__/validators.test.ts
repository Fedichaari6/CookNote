import {
  validateIsoDate,
  validateRecipeForm,
  validateRegister,
  type RecipeFormValues,
} from '../src/utils/validators';

const validForm: RecipeFormValues = {
  title: 'Pâtes maison',
  category: 'plat',
  difficulty: 'facile',
  durationMin: '20',
  servings: 2,
  image: null,
  ingredients: [{ key: 'a', name: 'Pâtes', quantity: '200', unit: 'g' }],
  steps: [{ key: 'b', text: 'Cuire les pâtes.' }],
};

describe('validateRegister', () => {
  it('refuse un mot de passe trop court et une confirmation différente', () => {
    const errors = validateRegister({
      name: 'Ali',
      email: 'ali@mail.com',
      password: '1234',
      confirm: '12345',
    });
    expect(errors.password).toBeDefined();
    expect(errors.confirm).toBeDefined();
    expect(errors.email).toBeUndefined();
  });
});

describe('validateRecipeForm', () => {
  it('accepte un formulaire valide et convertit les nombres', () => {
    const result = validateRecipeForm(validForm);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.durationMin).toBe(20);
      expect(result.value.ingredients[0]?.quantity).toBe(200);
    }
  });

  it('exige au moins un ingrédient, une étape et des quantités > 0', () => {
    const result = validateRecipeForm({
      ...validForm,
      ingredients: [{ key: 'a', name: 'Sel', quantity: '0', unit: 'g' }],
      steps: [{ key: 'b', text: '   ' }],
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors.ingredientRows.a).toBeDefined();
      expect(result.errors.steps).toBeDefined();
    }
  });
});

describe('validateIsoDate', () => {
  it('valide le format et l’existence de la date', () => {
    expect(validateIsoDate('2026-12-10')).toBeUndefined();
    expect(validateIsoDate('10/12/2026')).toBeDefined();
    expect(validateIsoDate('2026-02-31')).toBeDefined();
  });
});
