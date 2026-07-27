import { create } from 'zustand';
import { UserSettings } from '@/types/settings';
import { DEFAULT_SETTINGS } from '@/constants/defaults';
import { storageService } from '@/lib/storage';

interface SettingsState {
  settings: UserSettings;
  isLoading: boolean;
  loadSettings: () => Promise<void>;
  updateSettings: (newSettings: Partial<UserSettings>) => Promise<void>;
  resetSettings: () => Promise<void>;
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  settings: DEFAULT_SETTINGS,
  isLoading: true,

  loadSettings: async () => {
    try {
      const saved = await storageService.getSettings();
      if (saved) {
        set({ settings: { ...DEFAULT_SETTINGS, ...saved }, isLoading: false });
      } else {
        set({ settings: DEFAULT_SETTINGS, isLoading: false });
      }
    } catch {
      set({ settings: DEFAULT_SETTINGS, isLoading: false });
    }
  },

  updateSettings: async (newSettings: Partial<UserSettings>) => {
    const updated = { ...get().settings, ...newSettings };
    set({ settings: updated });
    await storageService.saveSettings(updated);
  },

  resetSettings: async () => {
    set({ settings: DEFAULT_SETTINGS });
    await storageService.saveSettings(DEFAULT_SETTINGS);
  },
}));
