import { scaleIngredients, scaleQuantity } from '../src/utils/scaleQuantity';

describe('scaleQuantity', () => {
  it('applique une règle de trois', () => {
    expect(scaleQuantity(200, 2, 3)).toBe(300);
    expect(scaleQuantity(1, 4, 2)).toBe(0.5);
  });

  it('arrondit à 2 décimales', () => {
    expect(scaleQuantity(100, 3, 1)).toBe(33.33);
  });

  it('renvoie la quantité inchangée si le nombre de personnes est invalide', () => {
    expect(scaleQuantity(150, 0, 4)).toBe(150);
  });

  it('recalcule tous les ingrédients sans modifier la recette d’origine', () => {
    const ingredients = [{ name: 'Pâtes', quantity: 200, unit: 'g' }];
    const scaled = scaleIngredients(ingredients, 2, 4);
    expect(scaled[0]?.quantity).toBe(400);
    expect(ingredients[0]?.quantity).toBe(200);
  });
});
