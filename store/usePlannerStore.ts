import { create } from 'zustand';
import { DailyPlanner, Task, PriorityItem, Appointment, MoodType, Template, ActiveTab } from '@/types/planner';
import { createEmptyDailyPlanner } from '@/constants/defaults';
import { formatDateToKey, calculateFocusScore, generateId } from '@/lib/utils';
import { storageService } from '@/lib/storage';

interface PlannerState {
  selectedDateStr: string; // YYYY-MM-DD
  activePlanner: DailyPlanner;
  allPlanners: Record<string, DailyPlanner>;
  activeTab: ActiveTab;
  isSaving: boolean;
  isLoading: boolean;
  searchFilter: string;
  categoryFilter: string;
  statusFilter: 'all' | 'active' | 'completed';

  // Actions
  setSelectedDate: (dateStr: string) => Promise<void>;
  setActiveTab: (tab: ActiveTab) => void;
  setSearchFilter: (query: string) => void;
  setCategoryFilter: (category: string) => void;
  setStatusFilter: (status: 'all' | 'active' | 'completed') => void;

  // Initializer
  initStore: () => Promise<void>;
  saveCurrentPlanner: () => Promise<void>;

  // Priority Actions
  updatePriority: (id: string, text: string) => void;
  togglePriority: (id: string) => void;

  // Task Actions
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'order' | 'completed'> & { completed?: boolean }) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  reorderTasks: (tasks: Task[]) => void;

  // Notes Action
  updateNotes: (notes: string) => void;

  // Appointment Actions
  addAppointment: (appt: Omit<Appointment, 'id'>) => void;
  updateAppointment: (id: string, updates: Partial<Appointment>) => void;
  toggleAppointment: (id: string) => void;
  deleteAppointment: (id: string) => void;

  // Water Tracker Actions
  incrementWater: () => void;
  decrementWater: () => void;
  setWaterGoal: (goal: number) => void;

  // Mood Actions
  setMood: (mood: MoodType | null, note?: string) => void;

  // Template Action
  applyTemplate: (template: Template) => void;
  clearCurrentDay: () => void;
}

export const usePlannerStore = create<PlannerState>((set, get) => ({
  selectedDateStr: formatDateToKey(new Date()),
  activePlanner: createEmptyDailyPlanner(formatDateToKey(new Date())),
  allPlanners: {},
  activeTab: 'planner',
  isSaving: false,
  isLoading: true,
  searchFilter: '',
  categoryFilter: 'all',
  statusFilter: 'all',

  setSelectedDate: async (dateStr: string) => {
    set({ selectedDateStr: dateStr });
    const existing = await storageService.getPlanner(dateStr);
    if (existing) {
      set({ activePlanner: existing });
    } else {
      const newPlanner = createEmptyDailyPlanner(dateStr);
      set({ activePlanner: newPlanner });
      await storageService.savePlanner(newPlanner);
    }
  },

  setActiveTab: (tab: ActiveTab) => set({ activeTab: tab }),
  setSearchFilter: (query: string) => set({ searchFilter: query }),
  setCategoryFilter: (category: string) => set({ categoryFilter: category }),
  setStatusFilter: (status: 'all' | 'active' | 'completed') => set({ statusFilter: status }),

  initStore: async () => {
    set({ isLoading: true });
    const todayStr = formatDateToKey(new Date());
    const all = await storageService.getAllPlanners();
    let current = all[todayStr];

    if (!current) {
      current = createEmptyDailyPlanner(todayStr);
      await storageService.savePlanner(current);
      all[todayStr] = current;
    }

    set({
      selectedDateStr: todayStr,
      activePlanner: current,
      allPlanners: all,
      isLoading: false,
    });
  },

  saveCurrentPlanner: async () => {
    set({ isSaving: true });
    const planner = get().activePlanner;
    const score = calculateFocusScore(planner);
    const updated = { ...planner, focusScore: score, updatedAt: Date.now() };

    set(state => ({
      activePlanner: updated,
      allPlanners: { ...state.allPlanners, [updated.dateStr]: updated },
    }));

    await storageService.savePlanner(updated);
    setTimeout(() => set({ isSaving: false }), 400);
  },

  // Priority Actions
  updatePriority: (id: string, text: string) => {
    set(state => {
      const topPriorities = state.activePlanner.topPriorities.map(p =>
        p.id === id ? { ...p, text } : p
      );
      return { activePlanner: { ...state.activePlanner, topPriorities } };
    });
    get().saveCurrentPlanner();
  },

  togglePriority: (id: string) => {
    set(state => {
      const topPriorities = state.activePlanner.topPriorities.map(p =>
        p.id === id ? { ...p, completed: !p.completed } : p
      );
      return { activePlanner: { ...state.activePlanner, topPriorities } };
    });
    get().saveCurrentPlanner();
  },

  // Task Actions
  addTask: (taskData) => {
    set(state => {
      const newTask: Task = {
        ...taskData,
        completed: taskData.completed ?? false,
        id: generateId(),
        createdAt: new Date().toISOString(),
        order: state.activePlanner.tasks.length,
      };
      const tasks = [...state.activePlanner.tasks, newTask];
      return { activePlanner: { ...state.activePlanner, tasks } };
    });
    get().saveCurrentPlanner();
  },

  updateTask: (id: string, updates: Partial<Task>) => {
    set(state => {
      const tasks = state.activePlanner.tasks.map(t =>
        t.id === id ? { ...t, ...updates } : t
      );
      return { activePlanner: { ...state.activePlanner, tasks } };
    });
    get().saveCurrentPlanner();
  },

  toggleTask: (id: string) => {
    set(state => {
      const tasks = state.activePlanner.tasks.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      );
      return { activePlanner: { ...state.activePlanner, tasks } };
    });
    get().saveCurrentPlanner();
  },

  deleteTask: (id: string) => {
    set(state => {
      const tasks = state.activePlanner.tasks.filter(t => t.id !== id);
      return { activePlanner: { ...state.activePlanner, tasks } };
    });
    get().saveCurrentPlanner();
  },

  reorderTasks: (tasks: Task[]) => {
    const updated = tasks.map((t, idx) => ({ ...t, order: idx }));
    set(state => ({ activePlanner: { ...state.activePlanner, tasks: updated } }));
    get().saveCurrentPlanner();
  },

  // Notes Action
  updateNotes: (notes: string) => {
    set(state => ({ activePlanner: { ...state.activePlanner, notes } }));
    get().saveCurrentPlanner();
  },

  // Appointment Actions
  addAppointment: (apptData) => {
    set(state => {
      const newAppt: Appointment = { ...apptData, id: generateId() };
      const appointments = [...state.activePlanner.appointments, newAppt].sort((a, b) =>
        a.time.localeCompare(b.time)
      );
      return { activePlanner: { ...state.activePlanner, appointments } };
    });
    get().saveCurrentPlanner();
  },

  updateAppointment: (id: string, updates: Partial<Appointment>) => {
    set(state => {
      const appointments = state.activePlanner.appointments
        .map(a => (a.id === id ? { ...a, ...updates } : a))
        .sort((a, b) => a.time.localeCompare(b.time));
      return { activePlanner: { ...state.activePlanner, appointments } };
    });
    get().saveCurrentPlanner();
  },

  toggleAppointment: (id: string) => {
    set(state => {
      const appointments = state.activePlanner.appointments.map(a =>
        a.id === id ? { ...a, completed: !a.completed } : a
      );
      return { activePlanner: { ...state.activePlanner, appointments } };
    });
    get().saveCurrentPlanner();
  },

  deleteAppointment: (id: string) => {
    set(state => {
      const appointments = state.activePlanner.appointments.filter(a => a.id !== id);
      return { activePlanner: { ...state.activePlanner, appointments } };
    });
    get().saveCurrentPlanner();
  },

  // Water Actions
  incrementWater: () => {
    set(state => {
      const count = state.activePlanner.waterCount + 1;
      return { activePlanner: { ...state.activePlanner, waterCount: count } };
    });
    get().saveCurrentPlanner();
  },

  decrementWater: () => {
    set(state => {
      const count = Math.max(state.activePlanner.waterCount - 1, 0);
      return { activePlanner: { ...state.activePlanner, waterCount: count } };
    });
    get().saveCurrentPlanner();
  },

  setWaterGoal: (waterGoal: number) => {
    set(state => ({ activePlanner: { ...state.activePlanner, waterGoal } }));
    get().saveCurrentPlanner();
  },

  // Mood Actions
  setMood: (mood: MoodType | null, moodNote?: string) => {
    set(state => ({
      activePlanner: {
        ...state.activePlanner,
        mood,
        moodNote: moodNote !== undefined ? moodNote : state.activePlanner.moodNote,
      },
    }));
    get().saveCurrentPlanner();
  },

  // Template Action
  applyTemplate: (template: Template) => {
    set(state => {
      const topPriorities: PriorityItem[] = template.topPriorities.map(text => ({
        id: generateId(),
        text,
        completed: false,
      }));

      const tasks: Task[] = template.tasks.map((t, idx) => ({
        ...t,
        id: generateId(),
        createdAt: new Date().toISOString(),
        order: idx,
      }));

      const appointments: Appointment[] = template.appointments.map(a => ({
        ...a,
        id: generateId(),
      })).sort((a, b) => a.time.localeCompare(b.time));

      const updated: DailyPlanner = {
        ...state.activePlanner,
        topPriorities,
        tasks,
        appointments,
        waterGoal: template.waterGoal || state.activePlanner.waterGoal,
        notes: template.notes || state.activePlanner.notes,
        updatedAt: Date.now(),
      };
      return { activePlanner: updated };
    });
    get().saveCurrentPlanner();
  },

  clearCurrentDay: () => {
    const empty = createEmptyDailyPlanner(get().selectedDateStr);
    set({ activePlanner: empty });
    get().saveCurrentPlanner();
  },
}));
