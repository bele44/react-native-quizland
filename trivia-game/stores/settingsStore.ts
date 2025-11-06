import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { getSettings, saveSettings } from '../services/storage';

interface SettingsData {
  playerName: string;
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  difficulty: 'easy' | 'medium' | 'hard';
  questionsPerGame: number;
  timePerQuestion: number;
  category: string;
  theme: 'light' | 'dark' | 'system';
}

interface SettingsState {
  // State
  settings: SettingsData;
  isLoading: boolean;
  error: string | null;

  // Actions
  loadSettings: () => Promise<void>;
  updateSettings: (newSettings: Partial<SettingsData>) => Promise<void>;
  resetSettings: () => void;
  clearError: () => void;
}

const defaultSettings: SettingsData = {
  playerName: '',
  soundEnabled: true,
  vibrationEnabled: true,
  difficulty: 'medium',
  questionsPerGame: 10,
  timePerQuestion: 30,
  category: 'general',
  theme: 'system',
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      // Initial state
      settings: defaultSettings,
      isLoading: false,
      error: null,

      // Actions
      loadSettings: async () => {
        set({ isLoading: true, error: null });
        try {
          const savedSettings = await getSettings();
          if (savedSettings) {
            set({ 
              settings: { ...defaultSettings, ...savedSettings },
              isLoading: false 
            });
          } else {
            set({ isLoading: false });
          }
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to load settings',
            isLoading: false 
          });
        }
      },

      updateSettings: async (newSettings: Partial<SettingsData>) => {
        set({ isLoading: true, error: null });
        try {
          const updatedSettings = { ...get().settings, ...newSettings };
          await saveSettings(updatedSettings);
          set({ 
            settings: updatedSettings,
            isLoading: false 
          });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to save settings',
            isLoading: false 
          });
          throw error;
        }
      },

      resetSettings: () => {
        set({ 
          settings: defaultSettings,
          error: null 
        });
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'settings-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ settings: state.settings }),
    }
  )
);
