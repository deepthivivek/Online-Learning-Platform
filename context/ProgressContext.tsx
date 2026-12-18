'use client';

import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { CourseCategory, LearnerState, QuizAttempt } from '@/types/lms';
import { toDateKey } from '@/utils/format';
import {
  CourseProgressSummary,
  DEMO_LEARNER_PROFILES,
  LEARNER_TRACKS,
  ProgressContextValue,
  STORAGE_KEY,
  StreakStats,
} from './progressConstants';
import { createSeedState } from './progressSeed';
import { loadStateFromStorage, saveStateToStorage } from './progressStorage';
import {
  computeCategoryProgress,
  computeContinueLearningCourses,
  computeCourseProgress,
  computeOverallProgress,
  computeStreakStats,
} from './progressSelectors';
import {
  applyCompleteCourseForDemo,
  applySignInLearner,
  applySignOutLearner,
  applyToggleLessonComplete,
  applyVideoPosition,
  createNoteRecord,
  withActiveWorkspace,
} from './progressMutations';

export { DEMO_LEARNER_PROFILES, LEARNER_TRACKS, STORAGE_KEY };
export type { CourseProgressSummary, StreakStats };

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<LearnerState>(() => loadStateFromStorage());

  const persist = useCallback((updater: (prev: LearnerState) => LearnerState) => {
    setState((prev) => {
      const updated = updater(prev);
      if (updated === prev) return prev;
      const next = withActiveWorkspace(updated);
      saveStateToStorage(next);
      return next;
    });
  }, []);

  const setVideoPosition = useCallback(
    (courseId: string, lessonId: string, timeSec: number) => {
      if (!Number.isFinite(timeSec) || timeSec < 0) return;
      persist((prev) => applyVideoPosition(prev, courseId, lessonId, timeSec));
    },
    [persist]
  );

  const getVideoPosition = useCallback(
    (courseId: string, lessonId: string) =>
      state.courseProgress[courseId]?.lessonPositionsSec?.[lessonId] ?? 0,
    [state.courseProgress]
  );

  const isLessonCompleted = useCallback(
    (courseId: string, lessonId: string) =>
      state.courseProgress[courseId]?.completedLessonIds?.includes(lessonId) ?? false,
    [state.courseProgress]
  );

  const toggleLessonComplete = useCallback(
    (courseId: string, lessonId: string, forceState?: boolean) => {
      persist((prev) => applyToggleLessonComplete(prev, courseId, lessonId, forceState));
    },
    [persist]
  );

  const addNote = useCallback(
    (courseId: string, lessonId: string, timestampSec: number, text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const newNote = createNoteRecord(courseId, lessonId, timestampSec, trimmed);
      persist((prev) => ({ ...prev, notes: [newNote, ...prev.notes] }));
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
    (courseId: string, lessonId: string) =>
      state.notes
        .filter((n) => n.courseId === courseId && n.lessonId === lessonId)
        .sort((a, b) => a.timestampSec - b.timestampSec),
    [state.notes]
  );

  const submitQuizAttempt = useCallback(
    (attemptInput: Omit<QuizAttempt, 'id' | 'completedAt'>): QuizAttempt => {
      const safeScore = Number.isFinite(attemptInput.scorePercent)
        ? Math.max(0, Math.min(100, Math.round(attemptInput.scorePercent)))
        : 0;
      const attempt: QuizAttempt = {
        ...attemptInput,
        scorePercent: safeScore,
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
      const scores = state.quizAttempts
        .filter((a) => a.courseId === courseId && a.quizId === quizId && Number.isFinite(a.scorePercent))
        .map((a) => a.scorePercent);
      return scores.length === 0 ? null : Math.max(...scores);
    },
    [state.quizAttempts]
  );

  const getQuizAttempts = useCallback(
    (courseId: string, quizId: string) =>
      state.quizAttempts.filter((a) => a.courseId === courseId && a.quizId === quizId),
    [state.quizAttempts]
  );

  const completeCourseForDemo = useCallback(
    (courseId: string) => {
      persist((prev) => applyCompleteCourseForDemo(prev, courseId));
    },
    [persist]
  );

  const setLearnerName = useCallback(
    (name: string) => {
      const trimmed = name.trim();
      persist((prev) => {
        const nextName = trimmed || prev.learnerName;
        const activeEmail = prev.learnerProfile.email.trim().toLowerCase();
        const nextSaved =
          prev.learnerProfile.isSignedIn && activeEmail
            ? (prev.savedProfiles ?? []).map((p) =>
                p.email.toLowerCase() === activeEmail ? { ...p, name: nextName } : p
              )
            : prev.savedProfiles;
        return {
          ...prev,
          learnerName: nextName,
          learnerProfile: { ...prev.learnerProfile, name: nextName },
          savedProfiles: nextSaved,
        };
      });
    },
    [persist]
  );

  const signInLearner = useCallback(
    (profile: { name: string; email: string; track: string }) => {
      persist((prev) => applySignInLearner(prev, profile));
    },
    [persist]
  );

  const signOutLearner = useCallback(() => {
    persist((prev) => applySignOutLearner(prev));
  }, [persist]);

  const resetDemoData = useCallback(() => {
    const fresh = createSeedState();
    setState(fresh);
    saveStateToStorage(fresh);
  }, []);

  const getCourseProgress = useCallback(
    (courseId: string) => computeCourseProgress(state, courseId),
    [state]
  );
  const getCategoryProgress = useCallback(
    (category: CourseCategory) => computeCategoryProgress(state, category),
    [state]
  );
  const getOverallProgress = useCallback(() => computeOverallProgress(state), [state]);
  const getStreakStats = useCallback(
    () => computeStreakStats(state.studyActivity),
    [state.studyActivity]
  );
  const getContinueLearningCourses = useCallback(
    () => computeContinueLearningCourses(state),
    [state]
  );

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
