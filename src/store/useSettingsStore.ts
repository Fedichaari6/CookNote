import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { zustandStorage } from './storage';

type SettingsState = {
  // Réglage de développement : fait échouer 1 requête sur 3 du repository.
  simulateErrors: boolean;
};

type SettingsActions = {
  setSimulateErrors: (enabled: boolean) => void;
};

export const useSettingsStore = create<SettingsState & SettingsActions>()(
  persist(
    (set) => ({
      simulateErrors: false,
      setSimulateErrors: (enabled) => set({ simulateErrors: enabled }),
    }),
    {
      name: 'settings',
      storage: createJSONStorage(() => zustandStorage),
      partialize: (state) => ({ simulateErrors: state.simulateErrors }),
    },
  ),
);
