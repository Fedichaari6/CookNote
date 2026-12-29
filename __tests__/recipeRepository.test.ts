import { recipeRepository } from '../src/repositories/recipeRepository';
import { RecipeNotFoundError } from '../src/repositories/errors';
import { useSettingsStore } from '../src/store/useSettingsStore';

// MMKV est un module natif : on le remplace par un stockage en mémoire pendant les tests.
jest.mock('react-native-mmkv', () => ({
  createMMKV: () => {
    const data = new Map<string, string>();
    return {
      getString: (key: string) => data.get(key),
      set: (key: string, value: string) => data.set(key, value),
      remove: (key: string) => data.delete(key),
    };
  },
}));

describe('recipeRepository', () => {
  afterEach(() => useSettingsStore.setState({ simulateErrors: false }));

  it('compte les 23 recettes des 5 catégories en parallèle', async () => {
    const counts = await recipeRepository.getCategoryCounts();
    expect(Object.keys(counts)).toHaveLength(5);
    expect(Object.values(counts).reduce((total, count) => total + count, 0)).toBe(23);
  });

  it('échoue si une des requêtes parallèles échoue', async () => {
    useSettingsStore.setState({ simulateErrors: true });
    await expect(recipeRepository.getCategoryCounts()).rejects.toThrow();
  });

  it('lève RecipeNotFoundError pour un identifiant inconnu', async () => {
    await expect(recipeRepository.getById('r-999')).rejects.toBeInstanceOf(RecipeNotFoundError);
  });
});
