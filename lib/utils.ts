import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { format } from "date-fns";
import { DailyPlanner, PriorityLevel, TaskCategory, MoodOption } from "@/types/planner";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
}

export function formatDateToKey(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

export function calculateFocusScore(planner: DailyPlanner): number {
  if (!planner) return 0;
  
  // 1. Top Priorities (weight: 30%)
  const prioritiesCount = planner.topPriorities.filter(p => p.text.trim().length > 0).length;
  const completedPriorities = planner.topPriorities.filter(p => p.completed && p.text.trim().length > 0).length;
  const priorityScore = prioritiesCount > 0 ? (completedPriorities / prioritiesCount) * 30 : 0;
  
  // 2. Tasks (weight: 40%)
  const totalTasks = planner.tasks.length;
  const completedTasks = planner.tasks.filter(t => t.completed).length;
  const taskScore = totalTasks > 0 ? (completedTasks / totalTasks) * 40 : 40; // Default full if no tasks
  
  // 3. Water Intake (weight: 15%)
  const waterGoal = planner.waterGoal || 8;
  const waterRatio = Math.min(planner.waterCount / waterGoal, 1);
  const waterScore = waterRatio * 15;
  
  // 4. Appointments / Day engagement (weight: 15%)
  const hasNotesOrAppointments = (planner.notes && planner.notes.trim().length > 10) || planner.appointments.length > 0;
  const engagementScore = hasNotesOrAppointments ? 15 : 5;

  const totalScore = Math.round(priorityScore + taskScore + waterScore + engagementScore);
  return Math.min(Math.max(totalScore, 0), 100);
}

export const MOOD_OPTIONS: MoodOption[] = [
  { type: 'excellent', emoji: '😁', label: 'Excellent', color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-200' },
  { type: 'happy', emoji: '😊', label: 'Happy', color: 'text-amber-600', bg: 'bg-amber-50 border-amber-200' },
  { type: 'calm', emoji: '😌', label: 'Calm', color: 'text-sky-600', bg: 'bg-sky-50 border-sky-200' },
  { type: 'neutral', emoji: '😐', label: 'Neutral', color: 'text-zinc-600', bg: 'bg-zinc-50 border-zinc-200' },
  { type: 'sad', emoji: '😔', label: 'Sad', color: 'text-indigo-600', bg: 'bg-indigo-50 border-indigo-200' },
  { type: 'stressed', emoji: '😫', label: 'Stressed', color: 'text-rose-600', bg: 'bg-rose-50 border-rose-200' },
];

export const PRIORITY_STYLES: Record<PriorityLevel, { label: string; badgeClass: string; borderClass: string }> = {
  high: { label: 'High', badgeClass: 'bg-rose-100 text-rose-800 border-rose-200', borderClass: 'border-l-rose-500' },
  medium: { label: 'Medium', badgeClass: 'bg-amber-100 text-amber-800 border-amber-200', borderClass: 'border-l-amber-500' },
  low: { label: 'Low', badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200', borderClass: 'border-l-emerald-500' },
};

export const CATEGORY_COLORS: Record<TaskCategory, string> = {
  Work: 'bg-blue-50 text-blue-700 border-blue-200',
  Personal: 'bg-purple-50 text-purple-700 border-purple-200',
  Health: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Study: 'bg-amber-50 text-amber-700 border-amber-200',
  Finance: 'bg-teal-50 text-teal-700 border-teal-200',
  Other: 'bg-stone-50 text-stone-700 border-stone-200',
};
