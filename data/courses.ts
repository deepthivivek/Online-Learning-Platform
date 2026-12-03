import { Course, Lesson } from '@/types/lms';
import { CURRICULUM_GROUP_A } from './curriculumGroupA';
import { CURRICULUM_GROUP_B } from './curriculumGroupB';
import { CURRICULUM_GROUP_C } from './curriculumGroupC';
import { normalizeCourse } from './videoCatalog';

const RAW_COURSES: Course[] = [
  ...CURRICULUM_GROUP_A,
  ...CURRICULUM_GROUP_B,
  ...CURRICULUM_GROUP_C,
];

export const COURSES: Course[] = RAW_COURSES.map(normalizeCourse);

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
