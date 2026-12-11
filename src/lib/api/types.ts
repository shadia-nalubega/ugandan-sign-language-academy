// Mirrors the Django REST contract documented in docs/DJANGO_API.md
export type Role = "learner" | "instructor" | "admin";
export type Level = "beginner" | "intermediate" | "advanced";

export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  role: Role;
  is_verified: boolean;
  onboarded: boolean;
  date_joined: string;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}
export interface AuthResponse extends AuthTokens {
  user: User;
}

export interface OnboardingPayload {
  reason: "family" | "healthcare" | "education" | "customer_service" | "personal" | "government";
  experience_level: Level | "none";
  goals: string[];
  weekly_minutes: number;
}

export interface Lesson {
  id: number;
  module_id: number;
  title: string;
  order: number;
  duration_minutes: number;
  video_url: string | null;
  transcript: string;
  visual_cues: string[];
  signs: { word: string; description: string }[];
}

export interface Module {
  id: number;
  course_id: number;
  title: string;
  order: number;
  lessons: Lesson[];
}

export interface Course {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  level: Level;
  category: "foundations" | "family" | "healthcare" | "education" | "business" | "public_service";
  duration_hours: number;
  lessons_count: number;
  enrolled_count: number;
  instructor: { id: number; name: string };
  is_published: boolean;
  modules?: Module[];
}

export interface LearningPath {
  id: number;
  title: string;
  description: string;
  course_slugs: string[];
  audience: string;
}

export interface Enrollment {
  course: Course;
  progress_percent: number;
  last_lesson_id: number | null;
  completed_lesson_ids: number[];
}

export interface LearnerStats {
  streak_days: number;
  hours_learned: number;
  signs_mastered: number;
  lessons_completed: number;
  weekly_activity: { day: string; minutes: number }[];
}

export type Exercise =
  | {
      id: number;
      type: "multiple_choice";
      prompt: string;
      cue: string;
      options: string[];
      answer: number;
    }
  | { id: number; type: "matching"; prompt: string; pairs: { sign: string; meaning: string }[] }
  | {
      id: number;
      type: "scenario";
      prompt: string;
      context: string;
      options: string[];
      answer: number;
      feedback: string;
    };

export interface VocabCard {
  id: number;
  word: string;
  description: string;
  category: string;
}

export interface StudentProgress {
  id: number;
  name: string;
  email: string;
  course_title: string;
  progress_percent: number;
  last_active: string;
  avg_score: number;
}

export interface AdminOverview {
  total_users: number;
  active_learners: number;
  courses: number;
  completion_rate: number;
  monthly_signups: { month: string; learners: number }[];
  category_split: { category: string; value: number }[];
}

export interface Paginated<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}
