'use client';

import React, { useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  ClipboardCheck,
  Clock,
  Copy,
  FileText,
  Play,
  PlayCircle,
  Star,
  Trash2,
  Users,
} from 'lucide-react';
import { getAllLessonsForCourse, getCourseById } from '@/data/courses';
import { useProgress } from '@/context/ProgressContext';
import { CourseArtwork } from '@/components/CourseArtwork';
import { StepBreadcrumb } from '@/components/StepBreadcrumb';
import { NotFoundCard } from '@/components/NotFoundCard';
import {
  formatDurationMinutes,
  formatNumber,
  formatTimecode,
} from '@/utils/format';

type CoursePartTab = 'videos' | 'notes' | 'quizzes';

export function CourseDetailPage() {
  const { courseId } = useParams<{ courseId: string }>();
  const course = getCourseById(courseId);

  const {
    state,
    getCourseProgress,
    isLessonCompleted,
    toggleLessonComplete,
    getBestQuizScore,
    getQuizAttempts,
    deleteNote,
    completeCourseForDemo,
  } = useProgress();

  const [activePart, setActivePart] = useState<CoursePartTab>('videos');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    if (course) {
      course.modules.forEach((m) => {
        initial[m.id] = true;
      });
    }
    return initial;
  });

  const allLessons = useMemo(() => (course ? getAllLessonsForCourse(course) : []), [course]);

  const coursePersonalNotes = useMemo(() => {
    if (!course) return [];
    const lessonLookup = new Map(allLessons.map((l) => [l.id, l.title]));
    return state.notes
      .filter((n) => n.courseId === course.id)
      .sort((a, b) => a.timestampSec - b.timestampSec)
      .map((n) => ({
        ...n,
        lessonTitle: lessonLookup.get(n.lessonId) ?? 'Video Topic',
      }));
  }, [allLessons, course, state.notes]);

  if (!course) {
    return (
      <NotFoundCard
        title="Course Not Found"
        description="We could not locate a course matching that identifier. Return to the catalog to browse available tracks."
      />
    );
  }

  const progress = getCourseProgress(course.id);
  const allTopicsCompleted =
    progress.totalLessons > 0 && progress.completedLessons >= progress.totalLessons;
  const allQuizzesPassed =
    progress.totalQuizzes === 0 || progress.passedQuizzes >= progress.totalQuizzes;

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

  const handleCopySnippet = async (code: string, key: string) => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(code);
      } else {
        const ta = document.createElement('textarea');
        ta.value = code;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopiedKey(key);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Ignore clipboard failures in restricted previews
    }
  };

  const firstLessonId = allLessons[0]?.id;
  const firstQuizId = course.quizzes[0]?.id;

  const primaryCtaLabel = progress.isCompleted
    ? 'View Certificate'
    : allTopicsCompleted && firstQuizId
      ? 'Take Course Quiz'
      : progress.completedLessons > 0
        ? 'Watch Next Topic'
        : 'Start First Topic Video';

  const primaryCtaHref = progress.isCompleted
    ? `/certificate/${course.id}`
    : allTopicsCompleted && firstQuizId
      ? `/quiz/${course.id}/${firstQuizId}`
      : `/learn/${course.id}/${progress.resumeLessonId}`;

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      <StepBreadcrumb
        trail={[
          { label: 'Browse Courses', to: '/' },
          { label: course.title },
        ]}
        activeStage={1}
        stageHint="Every course has 3 parts: 1. Videos (watch topics), 2. Notes (study guides & saved bookmarks), and 3. Quizzes (unlock your certificate)."
        courseId={course.id}
        firstLessonId={firstLessonId}
        quizId={firstQuizId}
      />

      {/* Structured 2-Column Desktop Layout: Main 3-Part Workspace | Sticky Tracking & Instructor Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left / Main Column */}
        <div className="lg:col-span-8 space-y-6">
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

          {/* 3-Part Course Workspace Selector: 1. Videos · 2. Notes · 3. Quizzes */}
          <div
            role="tablist"
            aria-label="Course learning parts"
            className="bg-white border border-slate-200 rounded-xl p-1.5 grid grid-cols-3 gap-1.5"
          >
            <button
              type="button"
              role="tab"
              id="tab-course-videos"
              aria-selected={activePart === 'videos'}
              aria-controls="panel-course-videos"
              onClick={() => setActivePart('videos')}
              className={`min-h-[48px] px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer flex items-center gap-2.5 ${
                activePart === 'videos'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <PlayCircle
                className={`w-4 h-4 shrink-0 ${
                  activePart === 'videos' ? 'text-sky-400' : 'text-sky-700'
                }`}
                aria-hidden="true"
              />
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-semibold truncate">1. Videos</div>
                <div
                  className={`text-[11px] font-mono-tabular truncate ${
                    activePart === 'videos' ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {progress.completedLessons}/{progress.totalLessons} topics
                </div>
              </div>
            </button>

            <button
              type="button"
              role="tab"
              id="tab-course-notes"
              aria-selected={activePart === 'notes'}
              aria-controls="panel-course-notes"
              onClick={() => setActivePart('notes')}
              className={`min-h-[48px] px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer flex items-center gap-2.5 ${
                activePart === 'notes'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <FileText
                className={`w-4 h-4 shrink-0 ${
                  activePart === 'notes' ? 'text-sky-400' : 'text-sky-700'
                }`}
                aria-hidden="true"
              />
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-semibold truncate">2. Notes</div>
                <div
                  className={`text-[11px] font-mono-tabular truncate ${
                    activePart === 'notes' ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {allLessons.length} guides · {coursePersonalNotes.length} saved
                </div>
              </div>
            </button>

            <button
              type="button"
              role="tab"
              id="tab-course-quizzes"
              aria-selected={activePart === 'quizzes'}
              aria-controls="panel-course-quizzes"
              onClick={() => setActivePart('quizzes')}
              className={`min-h-[48px] px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer flex items-center gap-2.5 ${
                activePart === 'quizzes'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <ClipboardCheck
                className={`w-4 h-4 shrink-0 ${
                  activePart === 'quizzes' ? 'text-sky-400' : 'text-sky-700'
                }`}
                aria-hidden="true"
              />
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-semibold truncate">3. Quizzes</div>
                <div
                  className={`text-[11px] font-mono-tabular truncate ${
                    activePart === 'quizzes' ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {progress.passedQuizzes}/{progress.totalQuizzes} passed
                </div>
              </div>
            </button>
          </div>

          {/* PART 1: VIDEOS (Curated YouTube Topics & Completion Tracking) */}
          {activePart === 'videos' && (
            <section
              id="panel-course-videos"
              role="tabpanel"
              aria-labelledby="tab-course-videos"
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    Part 1: Course Topics &amp; Curated YouTube Videos
                  </h2>
                  <p className="text-xs font-mono-tabular text-slate-500 mt-0.5">
                    {course.modules.length} modules · {progress.completedLessons} of{' '}
                    {progress.totalLessons} topics completed
                  </p>
                </div>
                <button
                  type="button"
                  onClick={toggleAllModules}
                  className="min-h-[36px] px-2.5 text-xs font-semibold text-sky-700 hover:underline cursor-pointer"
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
                        aria-controls={`module-panel-${mod.id}`}
                        className="w-full min-h-[56px] px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
                      >
                        <div className="space-y-1 min-w-0">
                          <h3 className="font-display text-base font-semibold text-slate-900">
                            {mod.title}
                          </h3>
                          <p className="text-xs text-slate-500">
                            {mod.description} ·{' '}
                            <span className="font-mono-tabular font-medium text-slate-700">
                              {modCompletedCount}/{mod.lessons.length} topics done
                            </span>
                          </p>
                        </div>
                        <span className="text-slate-400 shrink-0" aria-hidden="true">
                          {isOpen ? (
                            <ChevronUp className="w-5 h-5" />
                          ) : (
                            <ChevronDown className="w-5 h-5" />
                          )}
                        </span>
                      </button>

                      {isOpen && (
                        <div
                          id={`module-panel-${mod.id}`}
                          className="border-t border-slate-100 divide-y divide-slate-100"
                        >
                          {mod.lessons.map((lesson) => {
                            const completed = isLessonCompleted(course.id, lesson.id);
                            return (
                              <div
                                key={lesson.id}
                                className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
                              >
                                <div className="flex items-start gap-3 min-w-0 flex-1">
                                  <button
                                    type="button"
                                    onClick={() => toggleLessonComplete(course.id, lesson.id)}
                                    aria-pressed={completed}
                                    aria-label={
                                      completed
                                        ? `Mark ${lesson.title} incomplete`
                                        : `Mark ${lesson.title} complete`
                                    }
                                    title={completed ? 'Topic completed' : 'Mark topic complete'}
                                    className="mt-0.5 w-8 h-8 -ml-1.5 rounded-lg flex items-center justify-center hover:bg-slate-100 shrink-0 cursor-pointer"
                                  >
                                    {completed ? (
                                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                                    ) : (
                                      <Circle className="w-5 h-5 text-slate-300 hover:text-sky-600" />
                                    )}
                                  </button>

                                  <div className="min-w-0 flex-1">
                                    <Link
                                      to={`/learn/${course.id}/${lesson.id}`}
                                      className="text-sm font-semibold text-slate-900 hover:text-sky-700 transition-colors block"
                                    >
                                      {lesson.title}
                                    </Link>
                                    <p className="text-xs text-slate-500 line-clamp-2 mt-0.5 leading-relaxed">
                                      {lesson.summary}
                                    </p>
                                  </div>
                                </div>

                                <div className="flex items-center justify-between sm:justify-end gap-3 pl-9 sm:pl-0 shrink-0">
                                  <span className="inline-flex items-center gap-1 text-xs font-mono-tabular text-slate-500">
                                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                                    {formatTimecode(lesson.durationSec)}
                                  </span>
                                  <Link
                                    to={`/learn/${course.id}/${lesson.id}`}
                                    className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition-colors whitespace-nowrap"
                                  >
                                    <Play className="w-3 h-3" aria-hidden="true" />
                                    <span>Watch Video</span>
                                  </Link>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Smooth transition prompt to Part 2 & Part 3 */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    {allTopicsCompleted
                      ? 'All topic videos completed!'
                      : 'Ready for study notes or the course quiz?'}
                  </h3>
                  <p className="text-xs text-slate-600">
                    Review curated notes and your saved video timestamps in Part 2, or test your
                    skills in Part 3 to unlock your Certificate.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActivePart('notes')}
                    className="min-h-[38px] px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Open Part 2: Notes
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivePart('quizzes')}
                    className="min-h-[38px] px-3.5 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 cursor-pointer"
                  >
                    Open Part 3: Quizzes
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* PART 2: NOTES (Saved Personal Bookmarks + Curated Study Guides) */}
          {activePart === 'notes' && (
            <section
              id="panel-course-notes"
              role="tabpanel"
              aria-labelledby="tab-course-notes"
              className="space-y-6"
            >
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Part 2: Course Study Notes &amp; Saved Bookmarks
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Review your saved video timestamps alongside key concepts and code examples for every topic.
                </p>
              </div>

              {/* Learner's Personal Saved Timestamped Notes */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Your Saved Timestamped Notes ({coursePersonalNotes.length})
                  </h3>
                  {firstLessonId && (
                    <Link
                      to={`/learn/${course.id}/${firstLessonId}`}
                      className="text-xs font-semibold text-sky-700 hover:underline whitespace-nowrap"
                    >
                      Add notes in video player
                    </Link>
                  )}
                </div>

                {coursePersonalNotes.length === 0 ? (
                  <div className="p-6 rounded-lg bg-slate-50 border border-slate-200 text-center space-y-2">
                    <p className="text-sm font-medium text-slate-700">
                      No personal notes saved for this course yet
                    </p>
                    <p className="text-xs text-slate-500 max-w-md mx-auto">
                      Open any video topic in Part 1 and enter a note below the player to bookmark exact timestamps here.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {coursePersonalNotes.map((note) => (
                      <div
                        key={note.id}
                        className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                      >
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <Link
                              to={`/learn/${course.id}/${note.lessonId}?t=${Math.floor(note.timestampSec)}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-sky-100 text-sky-800 hover:bg-sky-200 font-mono-tabular font-semibold transition-colors"
                            >
                              <Play className="w-3 h-3" aria-hidden="true" />
                              <span>Jump to {formatTimecode(note.timestampSec)}</span>
                            </Link>
                            <span className="font-medium text-slate-700 truncate">
                              {note.lessonTitle}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                            {note.text}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => deleteNote(note.id)}
                          aria-label="Delete saved note"
                          className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-700 hover:bg-white shrink-0 cursor-pointer self-end sm:self-start"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Curated Study Reference for All Topics */}
              <div className="space-y-4">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Topic Study Guides &amp; Code Reference ({allLessons.length} topics)
                </h3>

                {allLessons.map((lesson, idx) => {
                  const completed = isLessonCompleted(course.id, lesson.id);
                  return (
                    <article
                      key={lesson.id}
                      className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                        <div className="space-y-0.5 min-w-0">
                          <div className="text-xs font-medium text-sky-700">
                            Topic {idx + 1} · {lesson.moduleTitle}
                          </div>
                          <h4 className="font-display text-base font-bold text-slate-900">
                            {lesson.title}
                          </h4>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          {completed && (
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Completed</span>
                            </span>
                          )}
                          <Link
                            to={`/learn/${course.id}/${lesson.id}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:underline whitespace-nowrap"
                          >
                            <span>Watch Video</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>

                      {lesson.conceptNotes.map((concept, cIdx) => {
                        const snippetKey = `${lesson.id}-${cIdx}`;
                        return (
                          <div key={snippetKey} className="space-y-2">
                            <h5 className="text-sm font-semibold text-slate-900">
                              {concept.heading}
                            </h5>
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                              {concept.body}
                            </p>
                            {concept.codeSnippet && (
                              <div className="rounded-lg overflow-hidden border border-slate-800 bg-slate-900">
                                <div className="flex items-center justify-between px-3.5 py-2 bg-slate-950/70 border-b border-slate-800">
                                  <span className="text-[11px] font-mono-tabular text-slate-400">
                                    Code Reference
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleCopySnippet(concept.codeSnippet!, snippetKey)
                                    }
                                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-100 transition-colors cursor-pointer"
                                  >
                                    {copiedKey === snippetKey ? (
                                      <>
                                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                                        <span className="text-emerald-300">Copied</span>
                                      </>
                                    ) : (
                                      <>
                                        <Copy className="w-3.5 h-3.5 text-slate-300" />
                                        <span>Copy Code</span>
                                      </>
                                    )}
                                  </button>
                                </div>
                                <pre className="p-3.5 text-slate-100 text-xs font-mono-tabular overflow-x-auto leading-relaxed">
                                  <code>{concept.codeSnippet}</code>
                                </pre>
                              </div>
                            )}
                          </div>
                        );
                      })}

                      {lesson.keyTakeaways.length > 0 && (
                        <div className="pt-3 border-t border-slate-100 space-y-2">
                          <div className="text-xs font-semibold text-slate-800">Key Takeaways</div>
                          <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-4 leading-relaxed">
                            {lesson.keyTakeaways.map((tk, tIdx) => (
                              <li key={tIdx}>{tk}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* PART 3: QUIZZES (Topic Completion Gate Status + Assessment Launch + Certificate Flow) */}
          {activePart === 'quizzes' && (
            <section
              id="panel-course-quizzes"
              role="tabpanel"
              aria-labelledby="tab-course-quizzes"
              className="space-y-5"
            >
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Part 3: Course Mastery Quizzes
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Complete the topic videos and pass the quiz below to finish the course and unlock your Certificate.
                </p>
              </div>

              {/* Topic Completion Readiness Banner */}
              <div
                className={`rounded-xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  allTopicsCompleted
                    ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                    : 'bg-sky-50/70 border-sky-200 text-slate-900'
                }`}
              >
                <div className="space-y-1">
                  <div className="text-sm font-semibold">
                    {allTopicsCompleted
                      ? `All ${progress.totalLessons} video topics completed — ready for your quiz!`
                      : `Topic Progress: ${progress.completedLessons} of ${progress.totalLessons} video topics completed`}
                  </div>
                  <p className="text-xs text-slate-600">
                    {allTopicsCompleted
                      ? 'Pass the assessment with 70% or higher to unlock your verifiable Certificate.'
                      : 'We recommend watching the remaining video topics in Part 1 first, or take the quiz right away to benchmark your knowledge.'}
                  </p>
                </div>
                {!allTopicsCompleted && (
                  <button
                    type="button"
                    onClick={() => setActivePart('videos')}
                    className="min-h-[38px] px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Return to Part 1: Videos
                  </button>
                )}
              </div>

              <div className="space-y-4">
                {course.quizzes.map((quiz) => {
                  const bestScore = getBestQuizScore(course.id, quiz.id);
                  const attempts = getQuizAttempts(course.id, quiz.id);
                  const passedThisQuiz = attempts.some((a) => a.passed);

                  return (
                    <div
                      key={quiz.id}
                      className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="flex items-start gap-3.5">
                          <div
                            className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                              passedThisQuiz
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-sky-50 text-sky-700'
                            }`}
                          >
                            {passedThisQuiz ? (
                              <CheckCircle2 className="w-5 h-5" />
                            ) : (
                              <ClipboardCheck className="w-5 h-5" />
                            )}
                          </div>
                          <div className="space-y-1">
                            <h3 className="font-display text-base font-bold text-slate-900">
                              {quiz.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-600">{quiz.description}</p>
                            <div className="text-xs text-slate-500 font-mono-tabular pt-1">
                              {quiz.questions.length} questions (Multiple Choice · Multi-Select · Ordering) ·{' '}
                              {Math.round(quiz.timeLimitSec / 60)} min · Pass at{' '}
                              {quiz.passingScorePercent}%
                              {bestScore !== null && ` · Best score: ${bestScore}%`}
                            </div>
                          </div>
                        </div>

                        <Link
                          to={`/quiz/${course.id}/${quiz.id}`}
                          className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                        >
                          {bestScore !== null ? 'Retake Quiz' : 'Start Quiz'}
                        </Link>
                      </div>

                      {attempts.length > 0 && (
                        <div className="pt-3 border-t border-slate-100 space-y-1.5">
                          <div className="text-xs font-semibold text-slate-700">
                            Recent Attempts ({attempts.length})
                          </div>
                          <div className="space-y-1">
                            {attempts.slice(0, 3).map((att) => (
                              <div
                                key={att.id}
                                className="flex items-center justify-between text-xs text-slate-600"
                              >
                                <span>
                                  {new Date(att.completedAt).toLocaleDateString('en-US', {
                                    month: 'short',
                                    day: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit',
                                  })}
                                </span>
                                <span
                                  className={`font-mono-tabular font-semibold ${
                                    att.passed ? 'text-emerald-700' : 'text-slate-700'
                                  }`}
                                >
                                  {att.scorePercent}% ({att.correctCount}/{att.totalCount}) ·{' '}
                                  {att.passed ? 'Passed' : 'Needs Review'}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>

        {/* Right / Sticky Progress Tracking, 3-Part Checklist & Instructor Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
          {/* Course Tracking & Certificate Unlock Card */}
          <section
            aria-label="Course tracking and completion status"
            className="bg-white border border-slate-200 rounded-xl p-6 space-y-5"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800">Course Completion Tracking</span>
                <span className="font-mono-tabular font-bold text-slate-900">
                  {progress.percent}%
                </span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={progress.percent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${course.title} progress: ${progress.percent}%`}
                className="w-full h-2 bg-slate-100 rounded-full overflow-hidden"
              >
                <div
                  className={`h-full rounded-full transition-all ${
                    progress.isCompleted ? 'bg-emerald-600' : 'bg-sky-600'
                  }`}
                  style={{ width: `${progress.percent}%` }}
                />
              </div>

              {/* 3-Part Milestones Checklist */}
              <div className="pt-2 space-y-2 text-xs">
                <div className="flex items-center justify-between text-slate-700">
                  <span className="inline-flex items-center gap-1.5">
                    {allTopicsCompleted ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                    ) : (
                      <Circle className="w-3.5 h-3.5 text-slate-300" aria-hidden="true" />
                    )}
                    <span>1. Video Topics</span>
                  </span>
                  <span className="font-mono-tabular font-semibold">
                    {progress.completedLessons}/{progress.totalLessons}
                  </span>
                </div>

                <div className="flex items-center justify-between text-slate-700">
                  <span className="inline-flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
                    <span>2. Study Notes</span>
                  </span>
                  <span className="font-mono-tabular font-semibold">
                    {coursePersonalNotes.length} saved
                  </span>
                </div>

                <div className="flex items-center justify-between text-slate-700">
                  <span className="inline-flex items-center gap-1.5">
                    {allQuizzesPassed ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                    ) : (
                      <Circle className="w-3.5 h-3.5 text-slate-300" aria-hidden="true" />
                    )}
                    <span>3. Mastery Quiz</span>
                  </span>
                  <span className="font-mono-tabular font-semibold">
                    {progress.passedQuizzes}/{progress.totalQuizzes} passed
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <Link
                to={primaryCtaHref}
                className={`w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-white text-sm font-medium transition-colors whitespace-nowrap ${
                  progress.isCompleted
                    ? 'bg-emerald-600 hover:bg-emerald-700'
                    : 'bg-slate-900 hover:bg-slate-800'
                }`}
              >
                {progress.isCompleted ? (
                  <Award className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Play className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{primaryCtaLabel}</span>
              </Link>

              {progress.isCompleted ? (
                <Link
                  to={`/learn/${course.id}/${progress.resumeLessonId}`}
                  className="w-full min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <span>Review Video Topics</span>
                </Link>
              ) : (
                <>
                  <Link
                    to={`/certificate/${course.id}`}
                    className="w-full min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    <Award className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                    <span>Certificate Status</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => completeCourseForDemo(course.id)}
                    className="w-full min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-sky-200 bg-sky-50/70 text-xs font-semibold text-sky-800 hover:bg-sky-100/70 transition-colors cursor-pointer"
                  >
                    <Award className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
                    <span>Demo: Mark Course Complete</span>
                  </button>
                </>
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
