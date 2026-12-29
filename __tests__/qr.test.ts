import { buildRecipeQr, parseRecipeQr } from '../src/utils/qr';

describe('parseRecipeQr', () => {
  it('extrait l’identifiant d’un QR CookNote', () => {
    expect(parseRecipeQr('cooknote://recipe/r-001')).toBe('r-001');
    expect(parseRecipeQr(buildRecipeQr('u-abc'))).toBe('u-abc');
  });

  it('renvoie null pour un autre contenu', () => {
    expect(parseRecipeQr('https://exemple.com')).toBeNull();
    expect(parseRecipeQr('cooknote://recipe/')).toBeNull();
  });
});
