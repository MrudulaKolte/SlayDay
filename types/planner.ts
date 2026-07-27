export type PriorityLevel = 'low' | 'medium' | 'high';

export type TaskCategory = 'Work' | 'Personal' | 'Health' | 'Study' | 'Finance' | 'Other';

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  priority: PriorityLevel;
  category: TaskCategory;
  dueTime?: string;
  notes?: string;
  order: number;
  createdAt: string;
}

export interface PriorityItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface Appointment {
  id: string;
  time: string; // e.g. "09:00"
  title: string;
  description?: string;
  category?: string;
  completed?: boolean;
}

export type MoodType = 'excellent' | 'happy' | 'calm' | 'neutral' | 'sad' | 'stressed';

export interface MoodOption {
  type: MoodType;
  emoji: string;
  label: string;
  color: string;
  bg: string;
}

export interface DailyPlanner {
  dateStr: string; // YYYY-MM-DD
  topPriorities: PriorityItem[];
  tasks: Task[];
  appointments: Appointment[];
  notes: string;
  waterCount: number;
  waterGoal: number;
  mood: MoodType | null;
  moodNote?: string;
  focusScore: number;
  updatedAt: number;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  category: 'work' | 'study' | 'wellness' | 'weekend' | 'custom';
  iconName?: string;
  topPriorities: string[];
  tasks: Array<Omit<Task, 'id' | 'createdAt'>>;
  appointments: Array<Omit<Appointment, 'id'> & { id?: string }>;
  waterGoal: number;
  notes?: string;
}

export type ActiveTab = 'planner' | 'calendar' | 'history' | 'templates' | 'settings';
