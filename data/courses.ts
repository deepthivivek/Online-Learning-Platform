import { Course, Lesson } from '@/types/lms';
import { ALL_RAW_COURSES } from './catalog';
import { normalizeCourse } from './videoCatalog';

/**
 * Every raw career roadmap passes through `normalizeCourse`, which guarantees:
 * - Lesson durations >= 300s, valid https video URLs, 4 key takeaways, and >= 8 transcript segments
 * - Quiz time limits >= 60s, passingScorePercent clamped to 1–100, course rating clamped to 0–5
 * - `durationMinutes` recomputed from the sum of normalized lesson durations
 */
export const COURSES: Course[] = ALL_RAW_COURSES.map(normalizeCourse);

export const CURRICULUM_STATS = {
  schemaVersion: 'v4.0-full-roadmaps',
  totalCourses: COURSES.length,
  totalModules: COURSES.reduce((acc, c) => acc + c.modules.length, 0),
  totalLessons: COURSES.reduce(
    (acc, c) => acc + c.modules.reduce((mAcc, m) => mAcc + m.lessons.length, 0),
    0
  ),
  totalHours: Math.round(
    COURSES.reduce((acc, c) => acc + c.durationMinutes, 0) / 60
  ),
  totalTranscriptLines: COURSES.reduce(
    (acc, c) =>
      acc +
      c.modules.reduce(
        (mAcc, m) => mAcc + m.lessons.reduce((lAcc, l) => lAcc + l.transcript.length, 0),
        0
      ),
    0
  ),
  totalQuizzes: COURSES.reduce((acc, c) => acc + c.quizzes.length, 0),
  totalQuizQuestions: COURSES.reduce(
    (acc, c) => acc + c.quizzes.reduce((qAcc, q) => qAcc + q.questions.length, 0),
    0
  ),
};

export function getCourseById(courseId: string | undefined): Course | undefined {
  if (!courseId) return undefined;
  return COURSES.find((c) => c.id === courseId);
}

export function getAllLessonsForCourse(
  course: Course
): (Lesson & { moduleId: string; moduleTitle: string })[] {
  return course.modules.flatMap((mod) =>
    mod.lessons.map((lesson) => ({
      ...lesson,
      moduleId: mod.id,
      moduleTitle: mod.title,
    }))
  );
}
