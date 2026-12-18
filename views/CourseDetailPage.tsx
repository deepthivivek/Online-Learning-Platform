'use client';

import React, { useMemo, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ClipboardCheck, FileText, PlayCircle } from 'lucide-react';
import { getAllLessonsForCourse, getCourseById } from '@/data/courses';
import { useProgress } from '@/context/ProgressContext';
import { StepBreadcrumb } from '@/components/StepBreadcrumb';
import { NotFoundCard } from '@/components/NotFoundCard';
import { CourseOverviewCard } from '@/components/course/CourseOverviewCard';
import { CourseVideosPanel } from '@/components/course/CourseVideosPanel';
import { CourseNotesPanel } from '@/components/course/CourseNotesPanel';
import { CourseQuizzesPanel } from '@/components/course/CourseQuizzesPanel';
import { CourseSidebar } from '@/components/course/CourseSidebar';

type CoursePartTab = 'videos' | 'notes' | 'quizzes';
const COURSE_PART_ORDER: CoursePartTab[] = ['videos', 'notes', 'quizzes'];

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
  const tabButtonRefs = useRef<Record<CoursePartTab, HTMLButtonElement | null>>({
    videos: null,
    notes: null,
    quizzes: null,
  });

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

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, current: CoursePartTab) => {
    const idx = COURSE_PART_ORDER.indexOf(current);
    let nextTab: CoursePartTab | null = null;
    if (e.key === 'ArrowRight') {
      nextTab = COURSE_PART_ORDER[(idx + 1) % COURSE_PART_ORDER.length];
    } else if (e.key === 'ArrowLeft') {
      nextTab =
        COURSE_PART_ORDER[(idx - 1 + COURSE_PART_ORDER.length) % COURSE_PART_ORDER.length];
    } else if (e.key === 'Home') {
      nextTab = COURSE_PART_ORDER[0];
    } else if (e.key === 'End') {
      nextTab = COURSE_PART_ORDER[COURSE_PART_ORDER.length - 1];
    }

    if (nextTab) {
      e.preventDefault();
      setActivePart(nextTab);
      tabButtonRefs.current[nextTab]?.focus();
    }
  };

  const firstLessonId = allLessons[0]?.id;
  const firstQuizId = course.quizzes[0]?.id;

  const primaryCtaLabel = progress.isCompleted
    ? 'View Certificate'
    : allTopicsCompleted && firstQuizId
      ? 'Take Quiz'
      : progress.completedLessons > 0
        ? 'Continue Lesson'
        : 'Start Learning';

  const primaryCtaHref = progress.isCompleted
    ? `/certificate/${course.id}`
    : allTopicsCompleted && firstQuizId
      ? `/quiz/${course.id}/${firstQuizId}`
      : `/learn/${course.id}/${progress.resumeLessonId}`;

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <StepBreadcrumb
        trail={[
          { label: 'Courses', to: '/' },
          { label: course.title },
        ]}
        activeStage={1}
        courseId={course.id}
        firstLessonId={firstLessonId}
        quizId={firstQuizId}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6 min-w-0">
          <CourseOverviewCard course={course} />

          <div
            role="tablist"
            aria-label="Course learning sections"
            className="bg-white border border-slate-200 rounded-xl p-1.5 grid grid-cols-3 gap-1.5"
          >
            <button
              ref={(el) => {
                tabButtonRefs.current.videos = el;
              }}
              type="button"
              role="tab"
              id="tab-course-videos"
              tabIndex={activePart === 'videos' ? 0 : -1}
              aria-selected={activePart === 'videos'}
              aria-controls="panel-course-videos"
              onClick={() => setActivePart('videos')}
              onKeyDown={(e) => handleTabKeyDown(e, 'videos')}
              className={`min-h-[48px] px-3 py-2 rounded-lg text-left transition-colors cursor-pointer flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-sky-600 ${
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
                <div className="text-xs sm:text-sm font-semibold truncate">Videos</div>
                <div
                  className={`text-[11px] font-mono tabular-nums truncate ${
                    activePart === 'videos' ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {progress.completedLessons}/{progress.totalLessons} done
                </div>
              </div>
            </button>

            <button
              ref={(el) => {
                tabButtonRefs.current.notes = el;
              }}
              type="button"
              role="tab"
              id="tab-course-notes"
              tabIndex={activePart === 'notes' ? 0 : -1}
              aria-selected={activePart === 'notes'}
              aria-controls="panel-course-notes"
              onClick={() => setActivePart('notes')}
              onKeyDown={(e) => handleTabKeyDown(e, 'notes')}
              className={`min-h-[48px] px-3 py-2 rounded-lg text-left transition-colors cursor-pointer flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-sky-600 ${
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
                <div className="text-xs sm:text-sm font-semibold truncate">Notes</div>
                <div
                  className={`text-[11px] font-mono tabular-nums truncate ${
                    activePart === 'notes' ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {coursePersonalNotes.length} saved
                </div>
              </div>
            </button>

            <button
              ref={(el) => {
                tabButtonRefs.current.quizzes = el;
              }}
              type="button"
              role="tab"
              id="tab-course-quizzes"
              tabIndex={activePart === 'quizzes' ? 0 : -1}
              aria-selected={activePart === 'quizzes'}
              aria-controls="panel-course-quizzes"
              onClick={() => setActivePart('quizzes')}
              onKeyDown={(e) => handleTabKeyDown(e, 'quizzes')}
              className={`min-h-[48px] px-3 py-2 rounded-lg text-left transition-colors cursor-pointer flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-sky-600 ${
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
                <div className="text-xs sm:text-sm font-semibold truncate">Quizzes</div>
                <div
                  className={`text-[11px] font-mono tabular-nums truncate ${
                    activePart === 'quizzes' ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {progress.passedQuizzes}/{progress.totalQuizzes} passed
                </div>
              </div>
            </button>
          </div>

          {activePart === 'videos' && (
            <CourseVideosPanel
              course={course}
              progress={progress}
              expandedModules={expandedModules}
              allExpanded={allExpanded}
              isLessonCompleted={isLessonCompleted}
              onToggleLessonComplete={toggleLessonComplete}
              onToggleModule={toggleModule}
              onToggleAllModules={toggleAllModules}
            />
          )}

          {activePart === 'notes' && (
            <CourseNotesPanel
              courseId={course.id}
              firstLessonId={firstLessonId}
              allLessons={allLessons}
              personalNotes={coursePersonalNotes}
              isLessonCompleted={isLessonCompleted}
              onDeleteNote={deleteNote}
            />
          )}

          {activePart === 'quizzes' && (
            <CourseQuizzesPanel
              course={course}
              progress={progress}
              allTopicsCompleted={allTopicsCompleted}
              getBestQuizScore={getBestQuizScore}
              getQuizAttempts={getQuizAttempts}
              onReturnToVideos={() => setActivePart('videos')}
            />
          )}
        </div>

        <CourseSidebar
          course={course}
          progress={progress}
          savedNotesCount={coursePersonalNotes.length}
          allTopicsCompleted={allTopicsCompleted}
          allQuizzesPassed={allQuizzesPassed}
          primaryCtaLabel={primaryCtaLabel}
          primaryCtaHref={primaryCtaHref}
          onCompleteForDemo={completeCourseForDemo}
        />
      </div>
    </div>
  );
}
