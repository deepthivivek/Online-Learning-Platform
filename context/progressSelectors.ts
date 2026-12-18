import { COURSES, getAllLessonsForCourse, getCourseById } from '@/data/courses';
import { Course, CourseCategory, LearnerState } from '@/types/lms';
import { getRelativeDateKey, toDateKey } from '@/utils/format';
import { CourseProgressSummary, StreakStats } from './progressConstants';

export function computeCourseProgress(
  state: Pick<LearnerState, 'courseProgress' | 'quizAttempts'>,
  courseId: string
): CourseProgressSummary {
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
  const percent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
  const isCompleted =
    totalLessons > 0 &&
    completedLessons === totalLessons &&
    (totalQuizzes === 0 || passedQuizzes >= totalQuizzes);
  const targetLesson =
    allLessons.find((l) => !completedSet.has(l.id)) ||
    (record?.lastLessonId ? allLessons.find((l) => l.id === record.lastLessonId) : undefined) ||
    allLessons[0];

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
}

export function computeCategoryProgress(
  state: Pick<LearnerState, 'courseProgress' | 'quizAttempts'>,
  category: CourseCategory
): number {
  const catCourses = COURSES.filter((c) => c.category === category);
  let totalLessons = 0;
  let completedLessons = 0;
  for (const c of catCourses) {
    const prog = computeCourseProgress(state, c.id);
    totalLessons += prog.totalLessons;
    completedLessons += prog.completedLessons;
  }
  return totalLessons === 0 ? 0 : Math.round((completedLessons / totalLessons) * 100);
}

export function computeOverallProgress(
  state: Pick<LearnerState, 'courseProgress' | 'quizAttempts'>
): number {
  let totalLessons = 0;
  let completedLessons = 0;
  for (const c of COURSES) {
    const prog = computeCourseProgress(state, c.id);
    totalLessons += prog.totalLessons;
    completedLessons += prog.completedLessons;
  }
  return totalLessons === 0 ? 0 : Math.round((completedLessons / totalLessons) * 100);
}

export function computeStreakStats(studyActivity: Record<string, number>): StreakStats {
  const last35Days: { dateKey: string; count: number; label: string }[] = [];
  for (let i = 34; i >= 0; i--) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() - i);
    const key = toDateKey(d);
    last35Days.push({
      dateKey: key,
      count: studyActivity[key] ?? 0,
      label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    });
  }

  let currentStreak = 0;
  const startOffset = (studyActivity[getRelativeDateKey(0)] ?? 0) > 0 ? 0 : 1;
  for (let i = startOffset; i < 365; i++) {
    if ((studyActivity[getRelativeDateKey(i)] ?? 0) > 0) currentStreak += 1;
    else break;
  }

  const activeDates = Object.entries(studyActivity)
    .filter(([, count]) => count > 0)
    .map(([dateKey]) => dateKey)
    .sort();

  let longestStreak = 0;
  let run = 0;
  let prevTime: number | null = null;
  for (const dateStr of activeDates) {
    const t = new Date(`${dateStr}T12:00:00`).getTime();
    run = prevTime !== null && Math.round((t - prevTime) / 86400000) === 1 ? run + 1 : 1;
    if (run > longestStreak) longestStreak = run;
    prevTime = t;
  }

  return {
    currentStreak,
    longestStreak: Math.max(longestStreak, currentStreak),
    totalActiveDays: activeDates.length,
    last35Days,
  };
}

export function computeContinueLearningCourses(
  state: Pick<LearnerState, 'courseProgress' | 'quizAttempts'>
): { course: Course; summary: CourseProgressSummary }[] {
  const results: { course: Course; summary: CourseProgressSummary }[] = [];
  for (const course of COURSES) {
    const summary = computeCourseProgress(state, course.id);
    const hasActivity =
      summary.completedLessons > 0 ||
      Object.keys(state.courseProgress[course.id]?.lessonPositionsSec ?? {}).length > 0;
    if (hasActivity && !summary.isCompleted) {
      results.push({ course, summary });
    }
  }
  return results.sort((a, b) => b.summary.percent - a.summary.percent);
}
