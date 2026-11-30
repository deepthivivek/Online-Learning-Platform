'use client';

import React, { createContext, useContext, useMemo, useState, useCallback } from 'react';
import { COURSES, getAllLessonsForCourse, getCourseById } from '@/data/courses';
import {
  Course,
  CourseCategory,
  CourseProgressRecord,
  LearnerProfile,
  LearnerState,
  QuizAttempt,
  TimestampedNote,
} from '@/types/lms';
import { getRelativeDateKey, toDateKey } from '@/utils/format';

export const STORAGE_KEY = 'kestrel_academy_v3';
const LEGACY_STORAGE_KEYS = [
  'kestrel_lms_state_v1',
  'kestrel_lms_state_v2',
  'kestrel_lms_state_v3',
  'kestrel_academy_v1',
  'kestrel_academy_v2',
];

export const LEARNER_TRACKS = [
  'Software Engineering Track',
  'AI & ML Track',
  'Systems Architecture Track',
  'Data Structures & Algorithms Track',
  'UI/UX Engineering Track',
] as const;

export const DEMO_LEARNER_PROFILES: {
  id: string;
  label: string;
  name: string;
  email: string;
  track: string;
  description: string;
}[] = [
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

function createSeedState(): LearnerState {
  const activity: Record<string, number> = {};
  for (let i = 0; i < 5; i++) {
    activity[getRelativeDateKey(i)] = i === 0 ? 3 : i === 2 ? 2 : 1;
  }
  activity[getRelativeDateKey(9)] = 2;
  activity[getRelativeDateKey(10)] = 1;
  activity[getRelativeDateKey(14)] = 3;
  activity[getRelativeDateKey(19)] = 1;
  activity[getRelativeDateKey(24)] = 2;

  const nowIso = new Date().toISOString();
  const yesterdayIso = new Date(Date.now() - 86400000).toISOString();

  return {
    learnerName: 'Alex Rivera',
    learnerProfile: {
      name: 'Alex Rivera',
      email: 'alex.rivera@kestrel.dev',
      track: 'Software Engineering Track',
      isSignedIn: true,
      signedInAt: nowIso,
    },
    courseProgress: {
      'react-nextjs-architecture': {
        completedLessonIds: [
          'lesson-rsc-tree',
          'lesson-streaming-suspense',
          'lesson-optimistic-ui',
        ],
        lessonPositionsSec: {
          'lesson-rsc-tree': 48,
          'lesson-url-state': 6,
        },
        lastLessonId: 'lesson-url-state',
      },
      'design-systems-typography': {
        completedLessonIds: ['lesson-type-scale'],
        lessonPositionsSec: {
          'lesson-a11y-contrast': 5,
        },
        lastLessonId: 'lesson-a11y-contrast',
      },
    },
    notes: [
      {
        id: 'note-seed-1',
        courseId: 'react-nextjs-architecture',
        lessonId: 'lesson-rsc-tree',
        timestampSec: 16,
        text: 'Boundary rule: only put "use client" on leaf controls (inputs, drawers, toggles). Top-level layouts pull imported helpers into the browser bundle.',
        updatedAt: yesterdayIso,
      },
      {
        id: 'note-seed-2',
        courseId: 'react-nextjs-architecture',
        lessonId: 'lesson-rsc-tree',
        timestampSec: 48,
        text: 'Slot pattern: pass <FacetList /> as `children` into a Client wrapper so JSX renders on the server first; add `import "server-only"` on DB helpers.',
        updatedAt: nowIso,
      },
      {
        id: 'note-seed-3',
        courseId: 'react-nextjs-architecture',
        lessonId: 'lesson-url-state',
        timestampSec: 4,
        text: 'Catalog bug prevention: always reset currentPage = 1 inside the same transition that updates search or category filters.',
        updatedAt: nowIso,
      },
    ],
    quizAttempts: [
      {
        id: 'attempt-seed-1',
        courseId: 'design-systems-typography',
        quizId: 'quiz-design-systems',
        scorePercent: 80,
        correctCount: 4,
        totalCount: 5,
        passed: true,
        timeTakenSec: 108,
        completedAt: yesterdayIso,
        breakdown: [
          {
            questionId: 'q-ui-1',
            prompt:
              'Why should countdown timers and dashboard metrics use `font-variant-numeric: tabular-nums`?',
            type: 'multiple-choice',
            isCorrect: true,
            userAnswerSummary:
              'It assigns uniform horizontal width to digits 0–9 so live-updating values do not jitter horizontally',
            correctAnswerSummary:
              'It assigns uniform horizontal width to digits 0–9 so live-updating values do not jitter horizontally',
            explanation:
              'Tabular figures give every digit an identical horizontal cell width, preventing adjacent icons or labels from shifting left and right each second.',
          },
          {
            questionId: 'q-ui-2',
            type: 'multi-select',
            prompt:
              'Which practices meet WCAG 2.1 AA accessibility standards for keyboard and low-vision users? (Select all that apply)',
            isCorrect: true,
            userAnswerSummary:
              'Pairing semantic red/green states with explicit icons and text labels; Using `:focus-visible` rings instead of stripping outlines with `outline: none`; Maintaining at least 4.5:1 contrast for normal body text and 44px mobile touch targets',
            correctAnswerSummary:
              'Pairing semantic red/green states with explicit icons and text labels; Using `:focus-visible` rings instead of stripping outlines with `outline: none`; Maintaining at least 4.5:1 contrast for normal body text and 44px mobile touch targets',
            explanation:
              'Dual-coded status cues, visible keyboard focus indicators, and >=4.5:1 contrast/44px touch targets are WCAG pillars; bare color dots fail non-color-perception requirements.',
          },
          {
            questionId: 'q-ui-3',
            prompt:
              'Order the 60-30-10 color budget from largest visual area to smallest focal accent:',
            type: 'drag-to-order',
            isCorrect: false,
            userAnswerSummary:
              '30% Structural surfaces, card backdrops, and hairline borders → 60% Dominant neutral canvas background → 10% High-intent focal accents on primary actions and active states',
            correctAnswerSummary:
              '60% Dominant neutral canvas background → 30% Structural surfaces, card backdrops, and hairline borders → 10% High-intent focal accents on primary actions and active states',
            explanation:
              '60% neutral canvas establishes calm reading space, 30% structural surfaces group information, and 10% accent concentrates attention on primary actions.',
          },
          {
            questionId: 'q-ui-4',
            prompt:
              'An outer card has `border-radius: 16px` and `padding: 8px`. What inner `border-radius` creates concentric visual geometry for a nested banner?',
            type: 'multiple-choice',
            isCorrect: true,
            userAnswerSummary: '8px (r_outer - padding)',
            correctAnswerSummary: '8px (r_outer - padding)',
            explanation:
              'Concentric curves satisfy `r_inner = r_outer - padding` (`16px - 8px = 8px`), avoiding uneven corner gaps.',
          },
          {
            questionId: 'q-ui-5',
            prompt:
              'Which CSS properties animate purely on the GPU compositor without triggering layout or paint recalculations?',
            type: 'multiple-choice',
            isCorrect: true,
            userAnswerSummary: 'transform and opacity',
            correctAnswerSummary: 'transform and opacity',
            explanation:
              'Animating `transform` and `opacity` skips layout reflow and paint stages, keeping UI transitions at 60fps.',
          },
        ],
      },
    ],
    studyActivity: activity,
  };
}

function sanitizeLearnerState(raw: unknown): LearnerState {
  const fallback = createSeedState();
  if (!raw || typeof raw !== 'object') return fallback;

  try {
    const obj = raw as Record<string, unknown>;
    const rawProfile =
      obj.learnerProfile && typeof obj.learnerProfile === 'object'
        ? (obj.learnerProfile as Record<string, unknown>)
        : null;

    const rawName =
      (rawProfile && typeof rawProfile.name === 'string' && rawProfile.name.trim()) ||
      (typeof obj.learnerName === 'string' && obj.learnerName.trim()) ||
      fallback.learnerName;

    const isSignedIn =
      rawProfile && typeof rawProfile.isSignedIn === 'boolean'
        ? rawProfile.isSignedIn
        : true;

    const learnerProfile: LearnerProfile = {
      name: rawName,
      email:
        rawProfile && typeof rawProfile.email === 'string'
          ? rawProfile.email.trim()
          : isSignedIn
            ? fallback.learnerProfile.email
            : '',
      track:
        rawProfile && typeof rawProfile.track === 'string' && rawProfile.track.trim().length > 0
          ? rawProfile.track.trim()
          : fallback.learnerProfile.track,
      isSignedIn,
      signedInAt:
        rawProfile && typeof rawProfile.signedInAt === 'string'
          ? rawProfile.signedInAt
          : undefined,
    };

    const learnerName = learnerProfile.name;

    const courseProgress: Record<string, CourseProgressRecord> = {};
    if (obj.courseProgress && typeof obj.courseProgress === 'object') {
      for (const [cid, val] of Object.entries(obj.courseProgress as Record<string, unknown>)) {
        if (!val || typeof val !== 'object') continue;
        const rec = val as Record<string, unknown>;
        const completedLessonIds = Array.isArray(rec.completedLessonIds)
          ? rec.completedLessonIds.filter((id): id is string => typeof id === 'string')
          : [];
        const lessonPositionsSec: Record<string, number> = {};
        if (rec.lessonPositionsSec && typeof rec.lessonPositionsSec === 'object') {
          for (const [lid, sec] of Object.entries(
            rec.lessonPositionsSec as Record<string, unknown>
          )) {
            if (typeof sec === 'number' && Number.isFinite(sec) && sec >= 0) {
              lessonPositionsSec[lid] = sec;
            }
          }
        }
        courseProgress[cid] = {
          completedLessonIds,
          lessonPositionsSec,
          lastLessonId: typeof rec.lastLessonId === 'string' ? rec.lastLessonId : undefined,
          completedAt: typeof rec.completedAt === 'string' ? rec.completedAt : undefined,
        };
      }
    }

    const notes: TimestampedNote[] = Array.isArray(obj.notes)
      ? obj.notes.filter((n): n is TimestampedNote => {
          if (!n || typeof n !== 'object') return false;
          const item = n as Record<string, unknown>;
          return (
            typeof item.id === 'string' &&
            typeof item.courseId === 'string' &&
            typeof item.lessonId === 'string' &&
            typeof item.timestampSec === 'number' &&
            Number.isFinite(item.timestampSec) &&
            typeof item.text === 'string' &&
            typeof item.updatedAt === 'string'
          );
        })
      : [];

    const quizAttempts: QuizAttempt[] = Array.isArray(obj.quizAttempts)
      ? obj.quizAttempts.filter((a): a is QuizAttempt => {
          if (!a || typeof a !== 'object') return false;
          const item = a as Record<string, unknown>;
          return (
            typeof item.id === 'string' &&
            typeof item.courseId === 'string' &&
            typeof item.quizId === 'string' &&
            typeof item.scorePercent === 'number' &&
            Array.isArray(item.breakdown)
          );
        })
      : [];

    const studyActivity: Record<string, number> = {};
    if (obj.studyActivity && typeof obj.studyActivity === 'object') {
      for (const [k, v] of Object.entries(obj.studyActivity as Record<string, unknown>)) {
        if (typeof v === 'number' && Number.isFinite(v) && v > 0) {
          studyActivity[k] = v;
        }
      }
    }

    return {
      learnerName,
      learnerProfile,
      courseProgress,
      notes,
      quizAttempts,
      studyActivity,
    };
  } catch {
    return fallback;
  }
}

function loadStateFromStorage(): LearnerState {
  if (typeof window === 'undefined') return createSeedState();
  try {
    for (const legacyKey of LEGACY_STORAGE_KEYS) {
      try {
        window.localStorage.removeItem(legacyKey);
      } catch {
        // Ignore individual key removal errors
      }
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seed = createSeedState();
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      } catch {
        // Ignore storage quota errors
      }
      return seed;
    }
    const parsed: unknown = JSON.parse(raw);
    return sanitizeLearnerState(parsed);
  } catch {
    const seed = createSeedState();
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    } catch {
      // Ignore storage quota errors
    }
    return seed;
  }
}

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

interface ProgressContextValue {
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

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<LearnerState>(() => loadStateFromStorage());

  const persist = useCallback((updater: (prev: LearnerState) => LearnerState) => {
    setState((prev) => {
      const next = updater(prev);
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore quota or private-mode errors
        }
      }
      return next;
    });
  }, []);

  const setVideoPosition = useCallback(
    (courseId: string, lessonId: string, timeSec: number) => {
      if (!Number.isFinite(timeSec) || timeSec < 0) return;
      const rounded = Math.floor(timeSec);
      persist((prev) => {
        const existing = prev.courseProgress[courseId] || {
          completedLessonIds: [],
          lessonPositionsSec: {},
        };
        if (
          existing.lessonPositionsSec[lessonId] === rounded &&
          existing.lastLessonId === lessonId
        ) {
          return prev;
        }
        return {
          ...prev,
          courseProgress: {
            ...prev.courseProgress,
            [courseId]: {
              ...existing,
              lastLessonId: lessonId,
              lessonPositionsSec: {
                ...existing.lessonPositionsSec,
                [lessonId]: rounded,
              },
            },
          },
        };
      });
    },
    [persist]
  );

  const getVideoPosition = useCallback(
    (courseId: string, lessonId: string) => {
      return state.courseProgress[courseId]?.lessonPositionsSec?.[lessonId] ?? 0;
    },
    [state.courseProgress]
  );

  const isLessonCompleted = useCallback(
    (courseId: string, lessonId: string) => {
      return state.courseProgress[courseId]?.completedLessonIds?.includes(lessonId) ?? false;
    },
    [state.courseProgress]
  );

  const toggleLessonComplete = useCallback(
    (courseId: string, lessonId: string, forceState?: boolean) => {
      const course = getCourseById(courseId);
      const todayKey = toDateKey(new Date());
      persist((prev) => {
        const existing = prev.courseProgress[courseId] || {
          completedLessonIds: [],
          lessonPositionsSec: {},
        };
        const currentlyCompleted = existing.completedLessonIds.includes(lessonId);
        const nextCompleted = typeof forceState === 'boolean' ? forceState : !currentlyCompleted;

        if (nextCompleted === currentlyCompleted) return prev;

        const nextIds = nextCompleted
          ? Array.from(new Set([...existing.completedLessonIds, lessonId]))
          : existing.completedLessonIds.filter((id) => id !== lessonId);

        const allLessons = course ? getAllLessonsForCourse(course) : [];
        const allDone =
          allLessons.length > 0 && allLessons.every((l) => nextIds.includes(l.id));

        return {
          ...prev,
          courseProgress: {
            ...prev.courseProgress,
            [courseId]: {
              ...existing,
              lastLessonId: lessonId,
              completedLessonIds: nextIds,
              completedAt: allDone ? existing.completedAt || new Date().toISOString() : undefined,
            },
          },
          studyActivity: nextCompleted
            ? {
                ...prev.studyActivity,
                [todayKey]: (prev.studyActivity[todayKey] ?? 0) + 1,
              }
            : prev.studyActivity,
        };
      });
    },
    [persist]
  );

  const addNote = useCallback(
    (courseId: string, lessonId: string, timestampSec: number, text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const newNote: TimestampedNote = {
        id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        courseId,
        lessonId,
        timestampSec: Math.max(0, Math.floor(timestampSec)),
        text: trimmed,
        updatedAt: new Date().toISOString(),
      };
      persist((prev) => ({
        ...prev,
        notes: [newNote, ...prev.notes],
      }));
    },
    [persist]
  );

  const updateNote = useCallback(
    (noteId: string, text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      persist((prev) => ({
        ...prev,
        notes: prev.notes.map((n) =>
          n.id === noteId ? { ...n, text: trimmed, updatedAt: new Date().toISOString() } : n
        ),
      }));
    },
    [persist]
  );

  const deleteNote = useCallback(
    (noteId: string) => {
      persist((prev) => ({
        ...prev,
        notes: prev.notes.filter((n) => n.id !== noteId),
      }));
    },
    [persist]
  );

  const getNotesForLesson = useCallback(
    (courseId: string, lessonId: string) => {
      return state.notes
        .filter((n) => n.courseId === courseId && n.lessonId === lessonId)
        .sort((a, b) => a.timestampSec - b.timestampSec);
    },
    [state.notes]
  );

  const submitQuizAttempt = useCallback(
    (attemptInput: Omit<QuizAttempt, 'id' | 'completedAt'>): QuizAttempt => {
      const attempt: QuizAttempt = {
        ...attemptInput,
        id: `attempt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        completedAt: new Date().toISOString(),
      };
      const todayKey = toDateKey(new Date());
      persist((prev) => ({
        ...prev,
        quizAttempts: [attempt, ...prev.quizAttempts],
        studyActivity: {
          ...prev.studyActivity,
          [todayKey]: (prev.studyActivity[todayKey] ?? 0) + 1,
        },
      }));
      return attempt;
    },
    [persist]
  );

  const getBestQuizScore = useCallback(
    (courseId: string, quizId: string): number | null => {
      const attempts = state.quizAttempts.filter(
        (a) => a.courseId === courseId && a.quizId === quizId
      );
      if (attempts.length === 0) return null;
      return Math.max(...attempts.map((a) => a.scorePercent));
    },
    [state.quizAttempts]
  );

  const getQuizAttempts = useCallback(
    (courseId: string, quizId: string) => {
      return state.quizAttempts.filter((a) => a.courseId === courseId && a.quizId === quizId);
    },
    [state.quizAttempts]
  );

  const completeCourseForDemo = useCallback(
    (courseId: string) => {
      const course = getCourseById(courseId);
      if (!course) return;
      const allLessons = getAllLessonsForCourse(course);
      const todayKey = toDateKey(new Date());
      const nowIso = new Date().toISOString();

      persist((prev) => {
        const existing = prev.courseProgress[courseId] || {
          completedLessonIds: [],
          lessonPositionsSec: {},
        };

        const existingAttempts = prev.quizAttempts;
        const newAttempts: QuizAttempt[] = [];
        for (const quiz of course.quizzes) {
          const alreadyPassed = existingAttempts.some(
            (a) => a.courseId === courseId && a.quizId === quiz.id && a.passed
          );
          if (!alreadyPassed) {
            newAttempts.push({
              id: `attempt-demo-${quiz.id}-${Date.now()}`,
              courseId,
              quizId: quiz.id,
              scorePercent: 100,
              correctCount: quiz.questions.length,
              totalCount: quiz.questions.length,
              passed: true,
              timeTakenSec: 65,
              completedAt: nowIso,
              breakdown: quiz.questions.map((q) => ({
                questionId: q.id,
                prompt: q.prompt,
                type: q.type,
                isCorrect: true,
                userAnswerSummary: 'Verified complete',
                correctAnswerSummary: 'Verified complete',
                explanation: q.explanation,
              })),
            });
          }
        }

        return {
          ...prev,
          courseProgress: {
            ...prev.courseProgress,
            [courseId]: {
              ...existing,
              completedLessonIds: allLessons.map((l) => l.id),
              lastLessonId: allLessons[0]?.id,
              completedAt: existing.completedAt || nowIso,
            },
          },
          quizAttempts: [...newAttempts, ...existingAttempts],
          studyActivity: {
            ...prev.studyActivity,
            [todayKey]: (prev.studyActivity[todayKey] ?? 0) + 1,
          },
        };
      });
    },
    [persist]
  );

  const setLearnerName = useCallback(
    (name: string) => {
      persist((prev) => ({
        ...prev,
        learnerName: name,
        learnerProfile: {
          ...prev.learnerProfile,
          name,
        },
      }));
    },
    [persist]
  );

  const signInLearner = useCallback(
    (profile: { name: string; email: string; track: string }) => {
      const cleanName = profile.name.trim() || 'Alex Rivera';
      const cleanEmail = profile.email.trim();
      const cleanTrack = profile.track.trim() || 'Software Engineering Track';
      persist((prev) => ({
        ...prev,
        learnerName: cleanName,
        learnerProfile: {
          name: cleanName,
          email: cleanEmail,
          track: cleanTrack,
          isSignedIn: true,
          signedInAt: new Date().toISOString(),
        },
      }));
    },
    [persist]
  );

  const signOutLearner = useCallback(() => {
    persist((prev) => ({
      ...prev,
      learnerName: 'Guest Learner',
      learnerProfile: {
        name: 'Guest Learner',
        email: '',
        track: 'General Curriculum',
        isSignedIn: false,
      },
    }));
  }, [persist]);

  const resetDemoData = useCallback(() => {
    const fresh = createSeedState();
    setState(fresh);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      } catch {
        // Ignore storage error
      }
    }
  }, []);

  const getCourseProgress = useCallback(
    (courseId: string): CourseProgressSummary => {
      const course = getCourseById(courseId);
      if (!course) {
        return {
          completedLessons: 0,
          totalLessons: 0,
          passedQuizzes: 0,
          totalQuizzes: 0,
          percent: 0,
          isCompleted: false,
          resumeLessonId: '',
          resumeLessonTitle: '',
        };
      }

      const allLessons = getAllLessonsForCourse(course);
      const record = state.courseProgress[courseId];
      const completedSet = new Set(record?.completedLessonIds ?? []);
      const completedLessons = allLessons.filter((l) => completedSet.has(l.id)).length;
      const totalLessons = allLessons.length;

      const passedQuizzes = course.quizzes.filter((q) =>
        state.quizAttempts.some((a) => a.courseId === courseId && a.quizId === q.id && a.passed)
      ).length;
      const totalQuizzes = course.quizzes.length;

      const percent =
        totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
      const isCompleted = totalLessons > 0 && completedLessons === totalLessons;

      const nextIncomplete = allLessons.find((l) => !completedSet.has(l.id));
      const lastLesson = record?.lastLessonId
        ? allLessons.find((l) => l.id === record.lastLessonId)
        : undefined;
      const targetLesson = nextIncomplete || lastLesson || allLessons[0];

      return {
        completedLessons,
        totalLessons,
        passedQuizzes,
        totalQuizzes,
        percent,
        isCompleted,
        resumeLessonId: targetLesson?.id ?? '',
        resumeLessonTitle: targetLesson?.title ?? '',
        completedAt: record?.completedAt,
      };
    },
    [state.courseProgress, state.quizAttempts]
  );

  const getCategoryProgress = useCallback(
    (category: CourseCategory) => {
      const catCourses = COURSES.filter((c) => c.category === category);
      if (catCourses.length === 0) return 0;
      let totalLessons = 0;
      let completedLessons = 0;
      for (const c of catCourses) {
        const prog = getCourseProgress(c.id);
        totalLessons += prog.totalLessons;
        completedLessons += prog.completedLessons;
      }
      if (totalLessons === 0) return 0;
      return Math.round((completedLessons / totalLessons) * 100);
    },
    [getCourseProgress]
  );

  const getOverallProgress = useCallback(() => {
    let totalLessons = 0;
    let completedLessons = 0;
    for (const c of COURSES) {
      const prog = getCourseProgress(c.id);
      totalLessons += prog.totalLessons;
      completedLessons += prog.completedLessons;
    }
    if (totalLessons === 0) return 0;
    return Math.round((completedLessons / totalLessons) * 100);
  }, [getCourseProgress]);

  const getStreakStats = useCallback((): StreakStats => {
    const last35Days: { dateKey: string; count: number; label: string }[] = [];
    for (let i = 34; i >= 0; i--) {
      const d = new Date();
      d.setHours(12, 0, 0, 0);
      d.setDate(d.getDate() - i);
      const key = toDateKey(d);
      const label = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      last35Days.push({
        dateKey: key,
        count: state.studyActivity[key] ?? 0,
        label,
      });
    }

    let currentStreak = 0;
    const todayCount = state.studyActivity[getRelativeDateKey(0)] ?? 0;
    const startOffset = todayCount > 0 ? 0 : 1;
    for (let i = startOffset; i < 365; i++) {
      const key = getRelativeDateKey(i);
      if ((state.studyActivity[key] ?? 0) > 0) {
        currentStreak += 1;
      } else {
        break;
      }
    }

    const activeDates = Object.entries(state.studyActivity)
      .filter(([, count]) => count > 0)
      .map(([dateKey]) => dateKey)
      .sort();

    let longestStreak = 0;
    let run = 0;
    let prevTime: number | null = null;
    for (const dateStr of activeDates) {
      const t = new Date(`${dateStr}T12:00:00`).getTime();
      if (prevTime !== null && Math.round((t - prevTime) / 86400000) === 1) {
        run += 1;
      } else {
        run = 1;
      }
      if (run > longestStreak) longestStreak = run;
      prevTime = t;
    }

    return {
      currentStreak,
      longestStreak: Math.max(longestStreak, currentStreak),
      totalActiveDays: activeDates.length,
      last35Days,
    };
  }, [state.studyActivity]);

  const getContinueLearningCourses = useCallback(() => {
    const results: { course: Course; summary: CourseProgressSummary }[] = [];
    for (const course of COURSES) {
      const summary = getCourseProgress(course.id);
      const hasActivity =
        summary.completedLessons > 0 ||
        Object.keys(state.courseProgress[course.id]?.lessonPositionsSec ?? {}).length > 0;
      if (hasActivity && !summary.isCompleted) {
        results.push({ course, summary });
      }
    }
    return results.sort((a, b) => b.summary.percent - a.summary.percent);
  }, [getCourseProgress, state.courseProgress]);

  const value = useMemo<ProgressContextValue>(
    () => ({
      state,
      setVideoPosition,
      getVideoPosition,
      isLessonCompleted,
      toggleLessonComplete,
      addNote,
      updateNote,
      deleteNote,
      getNotesForLesson,
      submitQuizAttempt,
      getBestQuizScore,
      getQuizAttempts,
      completeCourseForDemo,
      setLearnerName,
      signInLearner,
      signOutLearner,
      resetDemoData,
      getCourseProgress,
      getCategoryProgress,
      getOverallProgress,
      getStreakStats,
      getContinueLearningCourses,
    }),
    [
      state,
      setVideoPosition,
      getVideoPosition,
      isLessonCompleted,
      toggleLessonComplete,
      addNote,
      updateNote,
      deleteNote,
      getNotesForLesson,
      submitQuizAttempt,
      getBestQuizScore,
      getQuizAttempts,
      completeCourseForDemo,
      setLearnerName,
      signInLearner,
      signOutLearner,
      resetDemoData,
      getCourseProgress,
      getCategoryProgress,
      getOverallProgress,
      getStreakStats,
      getContinueLearningCourses,
    ]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return ctx;
}
