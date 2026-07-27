import { StorageService } from '@/types/storage';
import { DailyPlanner, Template } from '@/types/planner';
import { UserSettings } from '@/types/settings';

const STORAGE_KEYS = {
  PLANNER_PREFIX: 'daily_planner_date_',
  INDEX: 'daily_planner_index',
  SETTINGS: 'daily_planner_settings',
  TEMPLATES: 'daily_planner_templates',
};

export class LocalStorageService implements StorageService {
  private isAvailable(): boolean {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  }

  async getPlanner(dateStr: string): Promise<DailyPlanner | null> {
    if (!this.isAvailable()) return null;
    try {
      const raw = localStorage.getItem(`${STORAGE_KEYS.PLANNER_PREFIX}${dateStr}`);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      console.error(`Error reading planner for date ${dateStr}`, e);
      return null;
    }
  }

  async savePlanner(planner: DailyPlanner): Promise<void> {
    if (!this.isAvailable()) return;
    try {
      const key = `${STORAGE_KEYS.PLANNER_PREFIX}${planner.dateStr}`;
      localStorage.setItem(key, JSON.stringify(planner));
      
      // Update index list of dates
      const dates = await this.getDateIndex();
      if (!dates.includes(planner.dateStr)) {
        dates.push(planner.dateStr);
        localStorage.setItem(STORAGE_KEYS.INDEX, JSON.stringify(dates));
      }
    } catch (e) {
      console.error(`Error saving planner for date ${planner.dateStr}`, e);
    }
  }

  private async getDateIndex(): Promise<string[]> {
    if (!this.isAvailable()) return [];
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.INDEX);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  async getAllPlanners(): Promise<Record<string, DailyPlanner>> {
    if (!this.isAvailable()) return {};
    const dates = await this.getDateIndex();
    const map: Record<string, DailyPlanner> = {};
    for (const d of dates) {
      const planner = await this.getPlanner(d);
      if (planner) {
        map[d] = planner;
      }
    }
    return map;
  }

  async deletePlanner(dateStr: string): Promise<void> {
    if (!this.isAvailable()) return;
    localStorage.removeItem(`${STORAGE_KEYS.PLANNER_PREFIX}${dateStr}`);
    const dates = await this.getDateIndex();
    const updated = dates.filter(d => d !== dateStr);
    localStorage.setItem(STORAGE_KEYS.INDEX, JSON.stringify(updated));
  }

  async getSettings(): Promise<UserSettings | null> {
    if (!this.isAvailable()) return null;
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  async saveSettings(settings: UserSettings): Promise<void> {
    if (!this.isAvailable()) return;
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  }

  async getTemplates(): Promise<Template[]> {
    if (!this.isAvailable()) return [];
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.TEMPLATES);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  async saveTemplates(templates: Template[]): Promise<void> {
    if (!this.isAvailable()) return;
    localStorage.setItem(STORAGE_KEYS.TEMPLATES, JSON.stringify(templates));
  }

  async clearAllData(): Promise<void> {
    if (!this.isAvailable()) return;
    const dates = await this.getDateIndex();
    for (const d of dates) {
      localStorage.removeItem(`${STORAGE_KEYS.PLANNER_PREFIX}${d}`);
    }
    localStorage.removeItem(STORAGE_KEYS.INDEX);
    localStorage.removeItem(STORAGE_KEYS.SETTINGS);
    localStorage.removeItem(STORAGE_KEYS.TEMPLATES);
  }
}
