import { DailyPlanner, Template } from "@/types/planner";
import { UserSettings } from "@/types/settings";
import { generateId, formatDateToKey } from "@/lib/utils";

export const DEFAULT_SETTINGS: UserSettings = {
  theme: 'warm-beige',
  accentColor: '#C86D51',
  fontFamily: 'sans',
  defaultWaterGoal: 8,
  animationsEnabled: true,
  soundEnabled: true,
  timeFormat: '12h',
};

export const INITIAL_TEMPLATES: Template[] = [
  {
    id: 'template-work-day',
    name: 'Work Day',
    description: 'Structure your professional day with focused time blocks, key objectives, and team syncs.',
    category: 'work',
    topPriorities: [
      'Complete top priority project deliverable',
      'Conduct 1-on-1 team check-in',
      'Review quarterly targets and email updates'
    ],
    tasks: [
      { text: 'Morning Inbox Zero & Slack review', completed: false, priority: 'medium', category: 'Work', dueTime: '09:30', order: 0 },
      { text: 'Deep work block: Core feature implementation', completed: false, priority: 'high', category: 'Work', dueTime: '10:30', order: 1 },
      { text: 'Team sync meeting & sprint standup', completed: false, priority: 'medium', category: 'Work', dueTime: '14:00', order: 2 },
      { text: 'Code review & PR approvals', completed: false, priority: 'low', category: 'Work', dueTime: '16:30', order: 3 },
    ],
    appointments: [
      { id: generateId(), time: '09:00', title: 'Daily Team Standup', description: 'Zoom link in calendar' },
      { id: generateId(), time: '14:00', title: 'Product Review Meeting', description: 'Discuss Q3 Roadmap' },
    ],
    waterGoal: 8,
    notes: 'Focus strategy: 50min work blocks + 10min breaks. Avoid checking social media until 5 PM.',
  },
  {
    id: 'template-study-day',
    name: 'Study Day',
    description: 'Optimized for high retention, chapter reviews, pomodoro sessions, and notes revision.',
    category: 'study',
    topPriorities: [
      'Finish Chapter 4 reading & summarize key concepts',
      'Solve 10 practice problems',
      'Review active recall flashcards'
    ],
    tasks: [
      { text: 'Read & annotate textbook chapter', completed: false, priority: 'high', category: 'Study', dueTime: '10:00', order: 0 },
      { text: 'Complete online quiz assessment', completed: false, priority: 'medium', category: 'Study', dueTime: '13:00', order: 1 },
      { text: 'Synthesize lecture notes into flashcards', completed: false, priority: 'high', category: 'Study', dueTime: '16:00', order: 2 },
    ],
    appointments: [
      { id: generateId(), time: '11:00', title: 'Study Group Discussion', description: 'Library Room B' },
      { id: generateId(), time: '15:30', title: 'Professor Office Hours', description: 'Ask question on assignment #2' }
    ],
    waterGoal: 10,
    notes: 'Remember to stay hydrated and take short walk breaks every hour.',
  },
  {
    id: 'template-exam-day',
    name: 'Exam Day',
    description: 'Calm, structured schedule designed for peak performance and stress management.',
    category: 'study',
    topPriorities: [
      'Arrive 20 minutes early with full exam kit',
      'Review high-yield cheat sheet 1 hour before',
      'Get 8 hours of sleep & nutritious breakfast'
    ],
    tasks: [
      { text: 'Pack pens, calculator, student ID, and water bottle', completed: false, priority: 'high', category: 'Study', dueTime: '08:00', order: 0 },
      { text: 'Light review of formula summary sheet', completed: false, priority: 'medium', category: 'Study', dueTime: '09:00', order: 1 },
      { text: 'Post-exam wind down & relaxation', completed: false, priority: 'low', category: 'Personal', dueTime: '18:00', order: 2 }
    ],
    appointments: [
      { id: generateId(), time: '10:00', title: 'Midterm Examination', description: 'Main Examination Hall - Desk 42' }
    ],
    waterGoal: 8,
    notes: 'Take 3 deep breaths before starting the exam. Pace time evenly.',
  },
  {
    id: 'template-weekend',
    name: 'Weekend Reset',
    description: 'Recharge, organize personal life, enjoy hobbies, and prepare for a fresh week ahead.',
    category: 'weekend',
    topPriorities: [
      'Morning outdoor walk & fresh air',
      'Grocery shopping & healthy meal prep',
      'Unwind with a good book or movie'
    ],
    tasks: [
      { text: 'Weekly house cleanup & laundry', completed: false, priority: 'medium', category: 'Personal', dueTime: '11:00', order: 0 },
      { text: 'Buy fresh groceries for the week', completed: false, priority: 'high', category: 'Health', dueTime: '14:00', order: 1 },
      { text: 'Plan schedule for upcoming week', completed: false, priority: 'medium', category: 'Personal', dueTime: '19:00', order: 2 }
    ],
    appointments: [
      { id: generateId(), time: '12:30', title: 'Lunch with Friends', description: 'Garden Cafe' }
    ],
    waterGoal: 8,
    notes: 'No work emails today! Focus on rest and mindfulness.',
  }
];

export function createEmptyDailyPlanner(dateStr: string = formatDateToKey(new Date())): DailyPlanner {
  return {
    dateStr,
    topPriorities: [
      { id: generateId(), text: 'Finish key daily target', completed: false },
      { id: generateId(), text: 'Important meeting or workout', completed: false },
      { id: generateId(), text: 'Personal wellness goal', completed: false },
    ],
    tasks: [
      {
        id: generateId(),
        text: 'Morning planning & coffee session',
        completed: true,
        priority: 'low',
        category: 'Personal',
        dueTime: '08:30',
        order: 0,
        createdAt: new Date().toISOString(),
      },
      {
        id: generateId(),
        text: 'Review daily targets & priority tasks',
        completed: false,
        priority: 'high',
        category: 'Work',
        dueTime: '10:00',
        notes: 'Keep focused on top 3 priorities first.',
        order: 1,
        createdAt: new Date().toISOString(),
      },
      {
        id: generateId(),
        text: '30-minute afternoon walk or exercise',
        completed: false,
        priority: 'medium',
        category: 'Health',
        dueTime: '17:00',
        order: 2,
        createdAt: new Date().toISOString(),
      }
    ],
    appointments: [
      {
        id: generateId(),
        time: '11:00',
        title: 'Team Sync / Project Check-in',
        description: 'Review weekly progress and blockers',
        completed: false,
      },
      {
        id: generateId(),
        time: '15:00',
        title: 'Coffee & Strategy Session',
        description: 'Plan upcoming milestones',
        completed: false,
      }
    ],
    notes: '',
    waterCount: 3,
    waterGoal: 8,
    mood: 'happy',
    moodNote: 'Feeling productive and energetic today!',
    focusScore: 65,
    updatedAt: Date.now(),
  };
}
