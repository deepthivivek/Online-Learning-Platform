import {
  CourseProgressRecord,
  LearnerProfile,
  LearnerState,
  LearnerWorkspace,
  QuizAttempt,
  SavedLearnerSummary,
  TimestampedNote,
} from '@/types/lms';
import { LEGACY_STORAGE_KEYS, STORAGE_KEY } from './progressConstants';
import { createSeedState, emptyWorkspace, getWorkspaceKey } from './progressSeed';

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function isSafeKey(key: string): boolean {
  return key.length > 0 && !FORBIDDEN_KEYS.has(key);
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

export function sanitizeWorkspace(rawWs: unknown): LearnerWorkspace {
  if (!isPlainRecord(rawWs)) return emptyWorkspace();
  const obj = rawWs;

  const courseProgress: Record<string, CourseProgressRecord> = {};
  if (isPlainRecord(obj.courseProgress)) {
    for (const [cid, val] of Object.entries(obj.courseProgress)) {
      if (!isSafeKey(cid) || !isPlainRecord(val)) continue;
      const rec = val;
      const completedLessonIds = Array.isArray(rec.completedLessonIds)
        ? Array.from(new Set(rec.completedLessonIds.filter((id): id is string => typeof id === 'string' && id.length > 0)))
        : [];
      const lessonPositionsSec: Record<string, number> = {};
      if (isPlainRecord(rec.lessonPositionsSec)) {
        for (const [lid, sec] of Object.entries(rec.lessonPositionsSec)) {
          if (isSafeKey(lid) && typeof sec === 'number' && Number.isFinite(sec) && sec >= 0) {
            lessonPositionsSec[lid] = Math.floor(sec);
          }
        }
      }
      courseProgress[cid] = {
        completedLessonIds,
        lessonPositionsSec,
        lastLessonId: typeof rec.lastLessonId === 'string' && rec.lastLessonId.length > 0 ? rec.lastLessonId : undefined,
        completedAt: typeof rec.completedAt === 'string' && rec.completedAt.length > 0 ? rec.completedAt : undefined,
      };
    }
  }

  const notes: TimestampedNote[] = Array.isArray(obj.notes)
    ? obj.notes.filter((n): n is TimestampedNote => {
        if (!isPlainRecord(n)) return false;
        const item = n;
        return (
          typeof item.id === 'string' &&
          item.id.length > 0 &&
          typeof item.courseId === 'string' &&
          typeof item.lessonId === 'string' &&
          typeof item.timestampSec === 'number' &&
          Number.isFinite(item.timestampSec) &&
          item.timestampSec >= 0 &&
          typeof item.text === 'string' &&
          item.text.trim().length > 0 &&
          typeof item.updatedAt === 'string'
        );
      })
    : [];

  const quizAttempts: QuizAttempt[] = Array.isArray(obj.quizAttempts)
    ? obj.quizAttempts.filter((a): a is QuizAttempt => {
        if (!isPlainRecord(a)) return false;
        const item = a;
        return (
          typeof item.id === 'string' &&
          item.id.length > 0 &&
          typeof item.courseId === 'string' &&
          typeof item.quizId === 'string' &&
          typeof item.scorePercent === 'number' &&
          Number.isFinite(item.scorePercent) &&
          item.scorePercent >= 0 &&
          item.scorePercent <= 100 &&
          typeof item.correctCount === 'number' &&
          Number.isFinite(item.correctCount) &&
          item.correctCount >= 0 &&
          typeof item.totalCount === 'number' &&
          Number.isFinite(item.totalCount) &&
          item.totalCount >= 0 &&
          typeof item.passed === 'boolean' &&
          typeof item.timeTakenSec === 'number' &&
          Number.isFinite(item.timeTakenSec) &&
          item.timeTakenSec >= 0 &&
          typeof item.completedAt === 'string' &&
          Array.isArray(item.breakdown)
        );
      })
    : [];

  const studyActivity: Record<string, number> = {};
  if (isPlainRecord(obj.studyActivity)) {
    for (const [k, v] of Object.entries(obj.studyActivity)) {
      if (isSafeKey(k) && typeof v === 'number' && Number.isFinite(v)) {
        const count = Math.floor(v);
        if (count > 0) studyActivity[k] = count;
      }
    }
  }

  return { courseProgress, notes, quizAttempts, studyActivity };
}

export function sanitizeLearnerState(raw: unknown): LearnerState {
  const fallback = createSeedState();
  if (!isPlainRecord(raw)) return fallback;

  try {
    const obj = raw;
    const rawProfile = isPlainRecord(obj.learnerProfile) ? obj.learnerProfile : null;

    const rawName =
      (rawProfile && typeof rawProfile.name === 'string' && rawProfile.name.trim()) ||
      (typeof obj.learnerName === 'string' && obj.learnerName.trim()) ||
      fallback.learnerName;

    const rawEmail =
      rawProfile && typeof rawProfile.email === 'string' ? rawProfile.email.trim() : '';

    const isSignedIn =
      rawProfile && typeof rawProfile.isSignedIn === 'boolean'
        ? rawProfile.isSignedIn
        : Boolean(rawEmail);

    const learnerProfile: LearnerProfile = {
      name: isSignedIn ? rawName : 'Guest Learner',
      email: isSignedIn ? rawEmail : '',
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
    const activeWorkspace = sanitizeWorkspace(obj);
    const activeKey = getWorkspaceKey(learnerProfile);

    const workspaces: Record<string, LearnerWorkspace> = {
      ...(fallback.workspaces ?? {}),
    };
    if (isPlainRecord(obj.workspaces)) {
      for (const [key, ws] of Object.entries(obj.workspaces)) {
        if (isSafeKey(key)) workspaces[key] = sanitizeWorkspace(ws);
      }
    }
    workspaces[activeKey] = activeWorkspace;

    const seenEmails = new Set<string>();
    const savedProfiles: SavedLearnerSummary[] = [];
    const candidateProfiles = Array.isArray(obj.savedProfiles)
      ? obj.savedProfiles
      : [...(fallback.savedProfiles ?? [])];

    for (const item of candidateProfiles) {
      if (!isPlainRecord(item)) continue;
      if (
        typeof item.name !== 'string' ||
        item.name.trim().length === 0 ||
        typeof item.email !== 'string' ||
        item.email.trim().length === 0 ||
        typeof item.track !== 'string'
      ) {
        continue;
      }
      const lowerEmail = item.email.trim().toLowerCase();
      if (seenEmails.has(lowerEmail)) continue;
      seenEmails.add(lowerEmail);
      savedProfiles.push({
        name: item.name.trim(),
        email: item.email.trim(),
        track: item.track.trim() || fallback.learnerProfile.track,
        signedInAt: typeof item.signedInAt === 'string' ? item.signedInAt : undefined,
      });
    }

    if (learnerProfile.isSignedIn && learnerProfile.email) {
      const lower = learnerProfile.email.toLowerCase();
      if (!seenEmails.has(lower)) {
        savedProfiles.push({
          name: learnerProfile.name,
          email: learnerProfile.email,
          track: learnerProfile.track,
          signedInAt: learnerProfile.signedInAt,
        });
      }
    }

    return {
      learnerName,
      learnerProfile,
      courseProgress: activeWorkspace.courseProgress,
      notes: activeWorkspace.notes,
      quizAttempts: activeWorkspace.quizAttempts,
      studyActivity: activeWorkspace.studyActivity,
      workspaces,
      savedProfiles,
    };
  } catch {
    return fallback;
  }
}

export function saveStateToStorage(state: LearnerState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function loadStateFromStorage(): LearnerState {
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
      saveStateToStorage(seed);
      return seed;
    }
    const parsed: unknown = JSON.parse(raw);
    if (!isPlainRecord(parsed)) {
      const seed = createSeedState();
      saveStateToStorage(seed);
      return seed;
    }
    return sanitizeLearnerState(parsed);
  } catch {
    const seed = createSeedState();
    saveStateToStorage(seed);
    return seed;
  }
}
