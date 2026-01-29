
export type TaskCategory = 'cardio' | 'workout' | 'stretch' | 'meal' | 'habit' | 'sleep' | 'water';

export interface Exercise {
  id: string;
  name: string;
  category: TaskCategory;
  duration: string;
  instructions: string[];
  cues: string[];
  mistakes: string[];
  why: string;
  image: string;
}

export interface HabitInfo {
  id: string;
  name: string;
  category: TaskCategory;
  duration: string;
  importance: string;
  portionGuide: string;
  examples: string[];
  avoid: string;
}

export interface UserProfile {
  name: string;
  height: string;
  weight: string;
  age: number;
  goal: string;
  waterTarget: number;
}

export interface DailyLog {
  date: string;
  timestamp: number;
  completedTasks: string[];
  waterIntake: number; // glasses
  waterTarget?: number; // allow daily override or use profile default
  bedtime: string; // HH:mm
  wakeUpTime: string; // HH:mm
  mealTimes: Record<string, string>; // { 'breakfast': '08:00', ... }
  weight: number; // kg
  thighUpper: number; // cm
  thighMid: number; // cm
  glutes: number; // cm
  waist: number; // cm
  notes: string;
  photoUrl?: string;
}

export interface ScheduleDay {
  day: string;
  tasks: string[];
}
