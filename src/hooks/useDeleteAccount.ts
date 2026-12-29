import { useCallback } from 'react';
import { storage, themeKeyFor } from '@/store/storage';
import { useAuthStore } from '@/store/useAuthStore';
import { useFavoritesStore } from '@/store/useFavoritesStore';
import { useJournalStore } from '@/store/useJournalStore';
import { useRecipesStore } from '@/store/useRecipesStore';
import { useShoppingStore } from '@/store/useShoppingStore';

// Bonus : supprime le compte connecté et toutes ses données.
export function useDeleteAccount(): () => void {
  return useCallback(() => {
    const userId = useAuthStore.getState().currentUserId;
    if (userId === null) return;
    useFavoritesStore.getState().removeUserData(userId);
    useRecipesStore.getState().removeUserData(userId);
    useShoppingStore.getState().removeUserData(userId);
    useJournalStore.getState().removeUserData(userId);
    storage.remove(themeKeyFor(userId));
    // En dernier : la session passe à null et le RootNavigator affiche l'espace public.
    useAuthStore.getState().deleteAccount();
  }, []);
}
