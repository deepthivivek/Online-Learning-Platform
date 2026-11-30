'use client';

import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  ClipboardCheck,
  Clock,
  Play,
  Star,
  Users,
} from 'lucide-react';
import { getCourseById } from '@/data/courses';
import { useProgress } from '@/context/ProgressContext';
import { CourseArtwork } from '@/components/CourseArtwork';
import { NotFoundCard } from '@/components/NotFoundCard';
import {
  formatDurationMinutes,
  formatNumber,
  formatTimecode,
} from '@/utils/format';

export function CourseDetailPage() {
  const { courseId } = useParams<{ courseId: string }>();
  const course = getCourseById(courseId);

  const {
    getCourseProgress,
    isLessonCompleted,
    getBestQuizScore,
    completeCourseForDemo,
  } = useProgress();

  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    if (course) {
      course.modules.forEach((m) => {
        initial[m.id] = true;
      });
    }
    return initial;
  });

  if (!course) {
    return (
      <NotFoundCard
        title="Course Not Found"
        description="We could not locate a course matching that identifier. Return to the catalog to browse available tracks."
      />
    );
  }

  const progress = getCourseProgress(course.id);

  const toggleModule = (modId: string) => {
    setExpandedModules((prev) => ({
      ...prev,
      [modId]: !prev[modId],
    }));
  };

  const allExpanded = course.modules.every((m) => expandedModules[m.id] ?? true);
  const toggleAllModules = () => {
    const nextState = !allExpanded;
    const updated: Record<string, boolean> = {};
    course.modules.forEach((m) => {
      updated[m.id] = nextState;
    });
    setExpandedModules(updated);
  };

  const primaryCtaLabel = progress.isCompleted
    ? 'View Certificate'
    : progress.completedLessons > 0
      ? 'Continue Learning'
      : 'Start Course';

  const primaryCtaHref = progress.isCompleted
    ? `/certificate/${course.id}`
    : `/learn/${course.id}/${progress.resumeLessonId}`;

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Breadcrumb Back Navigation */}
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Course Catalog</span>
        </Link>
      </div>

      {/* Structured 2-Column Desktop Layout: Main Overview + Syllabus | Sticky Progress & Instructor Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left / Main Column */}
        <div className="lg:col-span-8 space-y-8">
          {/* Course Overview Header */}
          <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <CourseArtwork
              gradient={course.coverGradient}
              accent={course.coverAccent}
              motif={course.coverMotif}
              title={course.title}
              className="aspect-[21/9] w-full"
            />

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-sky-700">{course.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-slate-700">{course.level}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-mono-tabular font-semibold text-slate-800">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {course.rating.toFixed(1)}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">{formatNumber(course.enrolledCount)} enrolled</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">{formatDurationMinutes(course.durationMinutes)}</span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance leading-[1.2]">
                {course.title}
              </h1>

              <p className="text-base font-medium text-slate-700 leading-relaxed">
                {course.subtitle}
              </p>

              <p className="text-sm text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
                {course.description}
              </p>
            </div>
          </section>

          {/* Interactive Syllabus Accordion */}
          <section className="space-y-4" aria-label="Course syllabus">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">Course Syllabus</h2>
                <p className="text-xs font-mono-tabular text-slate-500 mt-0.5">
                  {course.modules.length} modules · {progress.totalLessons} lessons ·{' '}
                  {course.quizzes.length} assessment
                </p>
              </div>
              <button
                type="button"
                onClick={toggleAllModules}
                className="text-xs font-semibold text-sky-700 hover:underline cursor-pointer"
              >
                {allExpanded ? 'Collapse All Modules' : 'Expand All Modules'}
              </button>
            </div>

            <div className="space-y-3">
              {course.modules.map((mod) => {
                const isOpen = expandedModules[mod.id] ?? true;
                const modCompletedCount = mod.lessons.filter((l) =>
                  isLessonCompleted(course.id, l.id)
                ).length;

                return (
                  <div
                    key={mod.id}
                    className="bg-white border border-slate-200 rounded-xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => toggleModule(mod.id)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
                    >
                      <div className="space-y-1 min-w-0">
                        <h3 className="font-display text-base font-semibold text-slate-900">
                          {mod.title}
                        </h3>
                        <p className="text-xs text-slate-500">
                          {mod.description} ·{' '}
                          <span className="font-mono-tabular font-medium text-slate-700">
                            {modCompletedCount}/{mod.lessons.length} completed
                          </span>
                        </p>
                      </div>
                      <span className="text-slate-400 shrink-0">
                        {isOpen ? (
                          <ChevronUp className="w-5 h-5" />
                        ) : (
                          <ChevronDown className="w-5 h-5" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="border-t border-slate-100 divide-y divide-slate-100">
                        {mod.lessons.map((lesson) => {
                          const completed = isLessonCompleted(course.id, lesson.id);
                          return (
                            <Link
                              key={lesson.id}
                              to={`/learn/${course.id}/${lesson.id}`}
                              className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors group"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                {completed ? (
                                  <CheckCircle2
                                    className="w-5 h-5 text-emerald-600 shrink-0"
                                    aria-label="Lesson completed"
                                  />
                                ) : (
                                  <Circle
                                    className="w-5 h-5 text-slate-300 group-hover:text-sky-600 shrink-0"
                                    aria-label="Lesson not completed"
                                  />
                                )}
                                <div className="min-w-0">
                                  <div className="text-sm font-medium text-slate-900 group-hover:text-sky-700 truncate">
                                    {lesson.title}
                                  </div>
                                  <div className="text-xs text-slate-500 line-clamp-1">
                                    {lesson.summary}
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-3 shrink-0">
                                {completed && (
                                  <span className="hidden sm:inline text-xs font-medium text-emerald-700">
                                    Completed
                                  </span>
                                )}
                                <span className="inline-flex items-center gap-1 text-xs font-mono-tabular text-slate-500">
                                  <Clock className="w-3.5 h-3.5" />
                                  {formatTimecode(lesson.durationSec)}
                                </span>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Course Assessments */}
              {course.quizzes.map((quiz) => {
                const bestScore = getBestQuizScore(course.id, quiz.id);
                return (
                  <div
                    key={quiz.id}
                    className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
                        <ClipboardCheck className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-display text-base font-semibold text-slate-900">
                          {quiz.title}
                        </h3>
                        <p className="text-xs text-slate-600">{quiz.description}</p>
                        <div className="text-xs text-slate-500 font-mono-tabular">
                          {quiz.questions.length} questions · {Math.round(quiz.timeLimitSec / 60)} min
                          limit
                          {bestScore !== null && ` · Best score: ${bestScore}%`}
                        </div>
                      </div>
                    </div>
                    <Link
                      to={`/quiz/${course.id}/${quiz.id}`}
                      className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                    >
                      {bestScore !== null ? 'Review / Retake Quiz' : 'Take Quiz'}
                    </Link>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right / Sticky Progress & Instructor Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
          {/* Progress & Primary Action Card */}
          <section
            aria-label="Course progress and enrollment actions"
            className="bg-white border border-slate-200 rounded-xl p-6 space-y-5"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800">Your Course Progress</span>
                <span className="font-mono-tabular font-bold text-slate-900">
                  {progress.percent}%
                </span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    progress.isCompleted ? 'bg-emerald-600' : 'bg-sky-600'
                  }`}
                  style={{ width: `${progress.percent}%` }}
                />
              </div>
              <p className="text-xs text-slate-500 font-mono-tabular">
                {progress.completedLessons} of {progress.totalLessons} lessons completed ·{' '}
                {progress.passedQuizzes}/{progress.totalQuizzes} quiz passed
              </p>
            </div>

            <div className="space-y-2.5">
              <Link
                to={primaryCtaHref}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors whitespace-nowrap"
              >
                {progress.isCompleted ? (
                  <Award className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
                <span>{primaryCtaLabel}</span>
              </Link>

              {progress.isCompleted ? (
                <Link
                  to={`/learn/${course.id}/${progress.resumeLessonId}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <span>Review Lessons</span>
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => completeCourseForDemo(course.id)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <Award className="w-3.5 h-3.5 text-sky-700" />
                  <span>Demo: Unlock Certificate</span>
                </button>
              )}
            </div>

            <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2 text-slate-600">
                <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                <div>
                  <div className="font-mono-tabular font-semibold text-slate-900">
                    {formatDurationMinutes(course.durationMinutes)}
                  </div>
                  <div className="text-slate-500">Total Length</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                <div>
                  <div className="font-mono-tabular font-semibold text-slate-900">
                    {course.updatedAt}
                  </div>
                  <div className="text-slate-500">Last Updated</div>
                </div>
              </div>
            </div>
          </section>

          {/* Instructor Card */}
          <section
            aria-label="Course instructor"
            className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
          >
            <div className="text-xs font-semibold text-slate-500">Course Instructor</div>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-slate-900 text-white font-display font-bold text-lg flex items-center justify-center shrink-0">
                {course.instructor.initials}
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-base font-bold text-slate-900 truncate">
                  {course.instructor.name}
                </h2>
                <p className="text-xs text-slate-600">{course.instructor.role}</p>
                <p className="text-xs font-medium text-sky-700">{course.instructor.company}</p>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">{course.instructor.bio}</p>

            <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-4 text-xs">
              <div className="flex items-center gap-2 text-slate-700">
                <BookOpen className="w-4 h-4 text-slate-400 shrink-0" />
                <div>
                  <div className="font-mono-tabular font-semibold text-slate-900">
                    {course.instructor.coursesCount}
                  </div>
                  <div className="text-slate-500">Courses</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <Users className="w-4 h-4 text-slate-400 shrink-0" />
                <div>
                  <div className="font-mono-tabular font-semibold text-slate-900">
                    {formatNumber(course.instructor.studentsCount)}
                  </div>
                  <div className="text-slate-500">Students</div>
                </div>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
