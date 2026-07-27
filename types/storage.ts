import { DailyPlanner, Template } from './planner';
import { UserSettings } from './settings';

export interface StorageService {
  getPlanner(dateStr: string): Promise<DailyPlanner | null>;
  savePlanner(planner: DailyPlanner): Promise<void>;
  getAllPlanners(): Promise<Record<string, DailyPlanner>>;
  deletePlanner(dateStr: string): Promise<void>;
  
  getSettings(): Promise<UserSettings | null>;
  saveSettings(settings: UserSettings): Promise<void>;
  
  getTemplates(): Promise<Template[]>;
  saveTemplates(templates: Template[]): Promise<void>;
  
  clearAllData(): Promise<void>;
}
