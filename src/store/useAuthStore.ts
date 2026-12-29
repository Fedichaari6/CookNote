import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { Account, Status, User } from '@/types';
import { delay } from '@/utils/delay';
import { createId } from '@/utils/id';
import { generateSalt, hashPassword } from '@/utils/password';
import { zustandStorage } from './storage';

export type RegisterInput = { name: string; email: string; password: string };

// Résultat typé d'une action : succès, ou échec avec un message (et le champ concerné).
export type AuthResult = { ok: true } | { ok: false; message: string; field?: 'email' };

type AuthState = {
  // Comptes stockés sur le téléphone, indexés par identifiant.
  accounts: Record<string, Account>;
  // Session : identifiant de l'utilisateur connecté (null = espace public).
  currentUserId: string | null;
  status: Status;
  error: string | null;
};

type AuthActions = {
  register: (input: RegisterInput) => Promise<AuthResult>;
  login: (email: string, password: string) => Promise<AuthResult>;
  logout: () => void;
  deleteAccount: () => void;
  resetStatus: () => void;
};

const normalizeEmail = (email: string): string => email.trim().toLowerCase();

const findAccountByEmail = (
  accounts: Record<string, Account>,
  email: string,
): Account | undefined => Object.values(accounts).find((account) => account.email === email);

export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    (set, get) => ({
      accounts: {},
      currentUserId: null,
      status: 'idle',
      error: null,

      register: async ({ name, email, password }) => {
        set({ status: 'loading', error: null });
        // Délai simulé : l'action est asynchrone comme un vrai appel serveur.
        await delay(500);

        const normalizedEmail = normalizeEmail(email);
        if (findAccountByEmail(get().accounts, normalizedEmail) !== undefined) {
          const message = 'Cet email est déjà utilisé.';
          set({ status: 'error', error: message });
          return { ok: false, message, field: 'email' };
        }

        const salt = generateSalt();
        const account: Account = {
          id: createId('u'),
          name: name.trim(),
          email: normalizedEmail,
          salt,
          passwordHash: hashPassword(password, salt),
          createdAt: new Date().toISOString(),
        };

        set((state) => ({
          accounts: { ...state.accounts, [account.id]: account },
          currentUserId: account.id,
          status: 'success',
        }));
        return { ok: true };
      },

      login: async (email, password) => {
        set({ status: 'loading', error: null });
        await delay(500);

        const account = findAccountByEmail(get().accounts, normalizeEmail(email));
        // Message générique : on ne révèle pas si c'est l'email ou le mot de passe qui est faux.
        if (account === undefined || hashPassword(password, account.salt) !== account.passwordHash) {
          const message = 'Identifiants incorrects.';
          set({ status: 'error', error: message });
          return { ok: false, message };
        }

        set({ currentUserId: account.id, status: 'success' });
        return { ok: true };
      },

      logout: () => set({ currentUserId: null, status: 'idle', error: null }),

      deleteAccount: () =>
        set((state) => {
          if (state.currentUserId === null) return state;
          // Copie immuable puis suppression de la clé du compte courant.
          const others = { ...state.accounts };
          delete others[state.currentUserId];
          return { accounts: others, currentUserId: null, status: 'idle', error: null };
        }),

      resetStatus: () => set({ status: 'idle', error: null }),
    }),
    {
      name: 'auth',
      storage: createJSONStorage(() => zustandStorage),
      // On ne sauvegarde que les données utiles, pas status / error ni les fonctions.
      partialize: (state) => ({ accounts: state.accounts, currentUserId: state.currentUserId }),
      version: 1,
    },
  ),
);

/* ---------- Sélecteurs réutilisables ---------- */

export const useIsAuthenticated = (): boolean =>
  useAuthStore((state) => state.currentUserId !== null);

export const useCurrentUserId = (): string | null => useAuthStore((state) => state.currentUserId);

// On renvoie l'objet stocké (référence stable : pas de rendu inutile),
// typé User : les écrans ne voient ni le hash ni le sel.
export const useCurrentUser = (): User | null =>
  useAuthStore((state) =>
    state.currentUserId === null ? null : (state.accounts[state.currentUserId] ?? null),
  );
