import { createHash, randomBytes } from 'react-native-quick-crypto';

// Sel aléatoire propre à chaque compte : deux mots de passe identiques
// donnent deux hash différents.
export function generateSalt(): string {
  return randomBytes(16).toString('hex');
}

// SHA-256 de "sel:motDePasse". On ne stocke QUE ce hash, jamais le mot de passe.
export function hashPassword(password: string, salt: string): string {
  return createHash('sha256').update(`${salt}:${password}`).digest('hex');
}
