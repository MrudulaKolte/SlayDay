export type ThemeMode = 'warm-beige' | 'soft-cream' | 'terracotta' | 'sage' | 'dark-charcoal';
export type FontFamily = 'sans' | 'serif' | 'mono';

export interface UserSettings {
  theme: ThemeMode;
  accentColor: string; // hex or tailwind class
  fontFamily: FontFamily;
  defaultWaterGoal: number; // e.g. 8 glasses
  defaultTemplateId?: string;
  animationsEnabled: boolean;
  soundEnabled: boolean;
  timeFormat: '12h' | '24h';
}
