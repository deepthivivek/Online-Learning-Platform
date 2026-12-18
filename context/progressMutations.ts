import { getAllLessonsForCourse, getCourseById } from '@/data/courses';
import {
  LearnerProfile,
  LearnerState,
  LearnerWorkspace,
  QuizAttempt,
  TimestampedNote,
} from '@/types/lms';
import { toDateKey } from '@/utils/format';
import { emptyWorkspace, getWorkspaceKey } from './progressSeed';

export function withActiveWorkspace(updated: LearnerState): LearnerState {
  const activeKey = getWorkspaceKey(updated.learnerProfile);
  return {
    ...updated,
    workspaces: {
      ...(updated.workspaces ?? {}),
      [activeKey]: {
        courseProgress: updated.courseProgress,
        notes: updated.notes,
        quizAttempts: updated.quizAttempts,
        studyActivity: updated.studyActivity,
      },
    },
  };
}

export function applyVideoPosition(
  prev: LearnerState,
  courseId: string,
  lessonId: string,
  timeSec: number
): LearnerState {
  const rounded = Math.max(0, Math.floor(timeSec));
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
        lessonPositionsSec: { ...existing.lessonPositionsSec, [lessonId]: rounded },
      },
    },
  };
}

export function applyToggleLessonComplete(
  prev: LearnerState,
  courseId: string,
  lessonId: string,
  forceState?: boolean
): LearnerState {
  const course = getCourseById(courseId);
  const todayKey = toDateKey(new Date());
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
  const allDone = allLessons.length > 0 && allLessons.every((l) => nextIds.includes(l.id));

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
      ? { ...prev.studyActivity, [todayKey]: (prev.studyActivity[todayKey] ?? 0) + 1 }
      : prev.studyActivity,
  };
}

export function createNoteRecord(
  courseId: string,
  lessonId: string,
  timestampSec: number,
  text: string
): TimestampedNote {
  return {
    id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    courseId,
    lessonId,
    timestampSec: Math.max(0, Math.floor(timestampSec)),
    text,
    updatedAt: new Date().toISOString(),
  };
}

export function applyCompleteCourseForDemo(
  prev: LearnerState,
  courseId: string
): LearnerState {
  const course = getCourseById(courseId);
  if (!course) return prev;
  const allLessons = getAllLessonsForCourse(course);
  const todayKey = toDateKey(new Date());
  const nowIso = new Date().toISOString();

  const existing = prev.courseProgress[courseId] || {
    completedLessonIds: [],
    lessonPositionsSec: {},
  };
  const newAttempts: QuizAttempt[] = course.quizzes
    .filter(
      (q) =>
        !prev.quizAttempts.some((a) => a.courseId === courseId && a.quizId === q.id && a.passed)
    )
    .map((quiz) => ({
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
    }));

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
    quizAttempts: [...newAttempts, ...prev.quizAttempts],
    studyActivity: {
      ...prev.studyActivity,
      [todayKey]: (prev.studyActivity[todayKey] ?? 0) + 1,
    },
  };
}

export function applySignInLearner(
  prev: LearnerState,
  profile: { name: string; email: string; track: string }
): LearnerState {
  const cleanName = profile.name.trim() || 'Learner';
  const cleanEmail = profile.email.trim();
  const cleanTrack = profile.track.trim() || 'Software Engineering Track';
  const signedInAt = new Date().toISOString();

  const prevKey = getWorkspaceKey(prev.learnerProfile);
  const allWorkspaces: Record<string, LearnerWorkspace> = {
    ...(prev.workspaces ?? {}),
    [prevKey]: {
      courseProgress: prev.courseProgress,
      notes: prev.notes,
      quizAttempts: prev.quizAttempts,
      studyActivity: prev.studyActivity,
    },
  };
  const nextProfile: LearnerProfile = {
    name: cleanName,
    email: cleanEmail,
    track: cleanTrack,
    isSignedIn: true,
    signedInAt,
  };
  const nextKey = getWorkspaceKey(nextProfile);
  const targetWorkspace = allWorkspaces[nextKey] ?? emptyWorkspace();
  const lowerEmail = cleanEmail.toLowerCase();
  const nextSaved = lowerEmail
    ? [
        { name: cleanName, email: cleanEmail, track: cleanTrack, signedInAt },
        ...(prev.savedProfiles ?? []).filter((p) => p.email.toLowerCase() !== lowerEmail),
      ]
    : prev.savedProfiles ?? [];

  return {
    ...prev,
    learnerName: cleanName,
    learnerProfile: nextProfile,
    courseProgress: targetWorkspace.courseProgress,
    notes: targetWorkspace.notes,
    quizAttempts: targetWorkspace.quizAttempts,
    studyActivity: targetWorkspace.studyActivity,
    workspaces: { ...allWorkspaces, [nextKey]: targetWorkspace },
    savedProfiles: nextSaved,
  };
}

export function applySignOutLearner(prev: LearnerState): LearnerState {
  const prevKey = getWorkspaceKey(prev.learnerProfile);
  const allWorkspaces: Record<string, LearnerWorkspace> = {
    ...(prev.workspaces ?? {}),
    [prevKey]: {
      courseProgress: prev.courseProgress,
      notes: prev.notes,
      quizAttempts: prev.quizAttempts,
      studyActivity: prev.studyActivity,
    },
  };
  const guestWorkspace = allWorkspaces.guest ?? emptyWorkspace();

  return {
    ...prev,
    learnerName: 'Guest Learner',
    learnerProfile: {
      name: 'Guest Learner',
      email: '',
      track: 'General Curriculum',
      isSignedIn: false,
    },
    courseProgress: guestWorkspace.courseProgress,
    notes: guestWorkspace.notes,
    quizAttempts: guestWorkspace.quizAttempts,
    studyActivity: guestWorkspace.studyActivity,
    workspaces: { ...allWorkspaces, guest: guestWorkspace },
  };
}
