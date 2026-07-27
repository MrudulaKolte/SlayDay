import { create } from 'zustand';
import { Template } from '@/types/planner';
import { INITIAL_TEMPLATES } from '@/constants/defaults';
import { storageService } from '@/lib/storage';

interface TemplateState {
  templates: Template[];
  isLoading: boolean;
  loadTemplates: () => Promise<void>;
  addTemplate: (template: Template) => Promise<void>;
  deleteTemplate: (id: string) => Promise<void>;
}

export const useTemplateStore = create<TemplateState>((set, get) => ({
  templates: INITIAL_TEMPLATES,
  isLoading: true,

  loadTemplates: async () => {
    try {
      const saved = await storageService.getTemplates();
      if (saved && saved.length > 0) {
        set({ templates: saved, isLoading: false });
      } else {
        set({ templates: INITIAL_TEMPLATES, isLoading: false });
        await storageService.saveTemplates(INITIAL_TEMPLATES);
      }
    } catch {
      set({ templates: INITIAL_TEMPLATES, isLoading: false });
    }
  },

  addTemplate: async (template: Template) => {
    const updated = [template, ...get().templates];
    set({ templates: updated });
    await storageService.saveTemplates(updated);
  },

  deleteTemplate: async (id: string) => {
    const updated = get().templates.filter(t => t.id !== id);
    set({ templates: updated });
    await storageService.saveTemplates(updated);
  },
}));
