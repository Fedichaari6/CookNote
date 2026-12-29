import { useAuthStore } from './useAuthStore';

// Utilisé par les actions des stores (hors composants) : getState() lit la session courante.
// Chaque store range ses données dans byUser[userId] : deux comptes ne partagent rien.
export function requireUserId(): string {
  const userId = useAuthStore.getState().currentUserId;
  if (userId === null) {
    throw new Error('Aucun utilisateur connecté.');
  }
  return userId;
}
