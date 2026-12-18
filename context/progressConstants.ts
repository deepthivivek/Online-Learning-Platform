import {
  Course,
  CourseCategory,
  LearnerState,
  QuizAttempt,
  TimestampedNote,
} from '@/types/lms';

export const STORAGE_KEY = 'kestrel_academy_v5';

export const LEGACY_STORAGE_KEYS = [
  'kestrel_lms_state_v1',
  'kestrel_lms_state_v2',
  'kestrel_lms_state_v3',
  'kestrel_academy_v1',
  'kestrel_academy_v2',
  'kestrel_academy_v3',
  'kestrel_academy_v4',
] as const;

export const LEARNER_TRACKS = [
  'Software Engineering Track',
  'AI & ML Track',
  'Systems Architecture Track',
  'Data Structures & Algorithms Track',
  'UI/UX Engineering Track',
] as const;

export interface DemoLearnerProfile {
  id: string;
  label: string;
  name: string;
  email: string;
  track: string;
  description: string;
}

export const DEMO_LEARNER_PROFILES: DemoLearnerProfile[] = [
  {
    id: 'swe',
    label: 'Software Engineering Track',
    name: 'Alex Rivera',
    email: 'alex.rivera@kestrel.dev',
    track: 'Software Engineering Track',
    description: 'Full-stack React, TypeScript runtime safety, and accessible design systems.',
  },
  {
    id: 'ai-ml',
    label: 'AI & ML Track',
    name: 'Maya Lin',
    email: 'maya.lin@kestrel.dev',
    track: 'AI & ML Track',
    description: 'Hybrid RAG retrieval, citation verification, autograd, and transformer training.',
  },
  {
    id: 'systems',
    label: 'Systems Architecture Track',
    name: 'Samira Hassan',
    email: 'samira.hassan@kestrel.dev',
    track: 'Systems Architecture Track',
    description: 'Distributed consensus, idempotency, quorum consistency, and graph algorithms.',
  },
];

export interface CourseProgressSummary {
  completedLessons: number;
  totalLessons: number;
  passedQuizzes: number;
  totalQuizzes: number;
  percent: number;
  isCompleted: boolean;
  resumeLessonId: string;
  resumeLessonTitle: string;
  completedAt?: string;
}

export interface StreakStats {
  currentStreak: number;
  longestStreak: number;
  totalActiveDays: number;
  last35Days: { dateKey: string; count: number; label: string }[];
}

export interface ProgressContextValue {
  state: LearnerState;
  setVideoPosition: (courseId: string, lessonId: string, timeSec: number) => void;
  getVideoPosition: (courseId: string, lessonId: string) => number;
  isLessonCompleted: (courseId: string, lessonId: string) => boolean;
  toggleLessonComplete: (courseId: string, lessonId: string, forceState?: boolean) => void;
  addNote: (courseId: string, lessonId: string, timestampSec: number, text: string) => void;
  updateNote: (noteId: string, text: string) => void;
  deleteNote: (noteId: string) => void;
  getNotesForLesson: (courseId: string, lessonId: string) => TimestampedNote[];
  submitQuizAttempt: (attempt: Omit<QuizAttempt, 'id' | 'completedAt'>) => QuizAttempt;
  getBestQuizScore: (courseId: string, quizId: string) => number | null;
  getQuizAttempts: (courseId: string, quizId: string) => QuizAttempt[];
  completeCourseForDemo: (courseId: string) => void;
  setLearnerName: (name: string) => void;
  signInLearner: (profile: { name: string; email: string; track: string }) => void;
  signOutLearner: () => void;
  resetDemoData: () => void;
  getCourseProgress: (courseId: string) => CourseProgressSummary;
  getCategoryProgress: (category: CourseCategory) => number;
  getOverallProgress: () => number;
  getStreakStats: () => StreakStats;
  getContinueLearningCourses: () => { course: Course; summary: CourseProgressSummary }[];
}
