import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { JournalEntry, JournalInput } from '@/types';
import { createId } from '@/utils/id';
import { useCurrentUserId } from './useAuthStore';
import { requireUserId } from './session';
import { zustandStorage } from './storage';

type JournalState = {
  // Carnet de cuisine séparé par utilisateur.
  byUser: Record<string, JournalEntry[]>;
};

type JournalActions = {
  addEntry: (input: JournalInput) => JournalEntry;
  deleteEntry: (entryId: string) => void;
  removeUserData: (userId: string) => void;
};

const EMPTY_ENTRIES: JournalEntry[] = [];

export const useJournalStore = create<JournalState & JournalActions>()(
  persist(
    (set) => ({
      byUser: {},

      addEntry: (input) => {
        const userId = requireUserId();
        const entry: JournalEntry = { ...input, id: createId('j') };
        set((state) => ({
          byUser: {
            ...state.byUser,
            // Entrées triées de la plus récente à la plus ancienne.
            [userId]: [entry, ...(state.byUser[userId] ?? EMPTY_ENTRIES)].sort((a, b) =>
              b.date.localeCompare(a.date),
            ),
          },
        }));
        return entry;
      },

      deleteEntry: (entryId) => {
        const userId = requireUserId();
        set((state) => ({
          byUser: {
            ...state.byUser,
            [userId]: (state.byUser[userId] ?? EMPTY_ENTRIES).filter(
              (entry) => entry.id !== entryId,
            ),
          },
        }));
      },

      removeUserData: (userId) =>
        set((state) => {
          const others = { ...state.byUser };
          delete others[userId];
          return { byUser: others };
        }),
    }),
    {
      name: 'journal',
      storage: createJSONStorage(() => zustandStorage),
      partialize: (state) => ({ byUser: state.byUser }),
      version: 1,
    },
  ),
);

/* ---------- Sélecteurs réutilisables ---------- */

export const useJournalEntries = (): JournalEntry[] => {
  const userId = useCurrentUserId();
  return useJournalStore((state) =>
    userId === null ? EMPTY_ENTRIES : (state.byUser[userId] ?? EMPTY_ENTRIES),
  );
};

export const useJournalEntry = (entryId: string): JournalEntry | undefined =>
  useJournalEntries().find((entry) => entry.id === entryId);

// Valeur dérivée : note moyenne (null si le carnet est vide), arrondie à 0,1.
export const useAverageRating = (): number | null => {
  const userId = useCurrentUserId();
  return useJournalStore((state) => {
    const entries = userId === null ? EMPTY_ENTRIES : (state.byUser[userId] ?? EMPTY_ENTRIES);
    if (entries.length === 0) return null;
    const total = entries.reduce((sum, entry) => sum + entry.rating, 0);
    return Math.round((total / entries.length) * 10) / 10;
  });
};

export const useJournalCount = (): number => useJournalEntries().length;
