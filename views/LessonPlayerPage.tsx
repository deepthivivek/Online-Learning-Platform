'use client';

import React, { useCallback, useMemo, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  FileText,
  MessageSquarePlus,
} from 'lucide-react';
import { getAllLessonsForCourse, getCourseById } from '@/data/courses';
import { useProgress } from '@/context/ProgressContext';
import { VideoPlayer, VideoPlayerHandle } from '@/components/VideoPlayer';
import { StepBreadcrumb } from '@/components/StepBreadcrumb';
import { NotFoundCard } from '@/components/NotFoundCard';
import { LessonStudyGuide } from '@/components/lesson/LessonStudyGuide';
import { LessonTranscriptPanel } from '@/components/lesson/LessonTranscriptPanel';
import { LessonNotesPanel } from '@/components/lesson/LessonNotesPanel';
import { Course, Lesson, TranscriptSegment } from '@/types/lms';
import { formatTimecode } from '@/utils/format';
import { findActiveTranscriptSegment } from '@/utils/transcript';

type LessonWithModule = Lesson & { moduleId: string; moduleTitle: string };
type LessonSideTab = 'transcript' | 'notes';

function LessonPlayerInner({
  course,
  lesson,
  allLessons,
  lessonIndex,
  initialPos,
}: {
  course: Course;
  lesson: LessonWithModule;
  allLessons: LessonWithModule[];
  lessonIndex: number;
  initialPos: number;
}) {
  const {
    setVideoPosition,
    isLessonCompleted,
    toggleLessonComplete,
    getNotesForLesson,
    addNote,
    updateNote,
    deleteNote,
  } = useProgress();

  const playerRef = useRef<VideoPlayerHandle>(null);
  const transcriptTabRef = useRef<HTMLButtonElement>(null);
  const notesTabRef = useRef<HTMLButtonElement>(null);
  const autoCompletedRef = useRef(false);

  const [activeTab, setActiveTab] = useState<LessonSideTab>('transcript');
  const [liveTimeSec, setLiveTimeSec] = useState(initialPos);
  const [noteInput, setNoteInput] = useState('');
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  const prevLesson = lessonIndex > 0 ? allLessons[lessonIndex - 1] : undefined;
  const nextLesson =
    lessonIndex >= 0 && lessonIndex < allLessons.length - 1 ? allLessons[lessonIndex + 1] : undefined;

  const handleTimeUpdate = useCallback(
    (time: number, dur: number) => {
      setLiveTimeSec(time);
      if (dur > 0 && time / dur >= 0.9 && !autoCompletedRef.current) {
        autoCompletedRef.current = true;
        toggleLessonComplete(course.id, lesson.id, true);
      }
    },
    [course.id, lesson.id, toggleLessonComplete]
  );

  const handlePersistPosition = useCallback(
    (time: number) => {
      setVideoPosition(course.id, lesson.id, time);
    },
    [course.id, lesson.id, setVideoPosition]
  );

  const activeSegmentId = useMemo(
    () => findActiveTranscriptSegment(lesson.transcript, liveTimeSec)?.id ?? null,
    [lesson.transcript, liveTimeSec]
  );

  const completed = isLessonCompleted(course.id, lesson.id);
  const notes = getNotesForLesson(course.id, lesson.id);
  const firstQuiz = course.quizzes[0];

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    addNote(course.id, lesson.id, liveTimeSec, noteInput);
    setLiveAnnouncement(`Saved note at ${formatTimecode(liveTimeSec)}.`);
    setNoteInput('');
    setActiveTab('notes');
  };

  const handleSaveTranscriptNote = useCallback(
    (segment: TranscriptSegment) => {
      addNote(course.id, lesson.id, segment.startSec, segment.text);
      setLiveAnnouncement(`Saved transcript line at ${formatTimecode(segment.startSec)} to notes.`);
    },
    [addNote, course.id, lesson.id]
  );

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const next: LessonSideTab = activeTab === 'transcript' ? 'notes' : 'transcript';
      setActiveTab(next);
      if (next === 'transcript') transcriptTabRef.current?.focus();
      else notesTabRef.current?.focus();
    }
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div role="status" aria-live="polite" className="sr-only">
        {liveAnnouncement}
      </div>

      <StepBreadcrumb
        trail={[
          { label: 'Courses', to: '/' },
          { label: course.title, to: `/course/${course.id}` },
          { label: `Lesson ${lessonIndex + 1} of ${allLessons.length}` },
        ]}
        activeStage={2}
        courseId={course.id}
        firstLessonId={allLessons[0]?.id}
        quizId={firstQuiz?.id}
      />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="space-y-1 min-w-0">
          <p className="text-xs font-medium text-sky-700">
            {lesson.moduleTitle} · Lesson {lessonIndex + 1} of {allLessons.length}
          </p>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900 truncate">
            {lesson.title}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              const nextState = !completed;
              toggleLessonComplete(course.id, lesson.id);
              setLiveAnnouncement(
                nextState ? 'Lesson marked as complete.' : 'Lesson marked as incomplete.'
              );
            }}
            aria-pressed={completed}
            className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 ${
              completed
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {completed ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                <span>Completed</span>
              </>
            ) : (
              <>
                <Circle className="w-4 h-4 text-slate-400" aria-hidden="true" />
                <span>Mark Complete</span>
              </>
            )}
          </button>

          {prevLesson && (
            <Link
              to={`/learn/${course.id}/${prevLesson.id}`}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Previous</span>
            </Link>
          )}

          {nextLesson ? (
            <Link
              to={`/learn/${course.id}/${nextLesson.id}`}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <span>Next Lesson</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          ) : firstQuiz ? (
            <Link
              to={`/quiz/${course.id}/${firstQuiz.id}`}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-sky-600 text-white text-xs font-medium hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Take Quiz</span>
            </Link>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-5 min-w-0">
          <VideoPlayer
            key={lesson.id}
            ref={playerRef}
            lesson={lesson}
            courseTitle={course.title}
            accentColor={course.coverAccent}
            initialTimeSec={initialPos}
            onTimeUpdate={handleTimeUpdate}
            onPersistPosition={handlePersistPosition}
          />

          <form
            onSubmit={handleSaveNote}
            className="bg-white border border-slate-200 rounded-xl p-3.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
          >
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-slate-100 text-slate-800 text-xs font-mono tabular-nums font-medium shrink-0 self-start sm:self-center">
              <MessageSquarePlus className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
              <span>{formatTimecode(liveTimeSec)}</span>
            </div>
            <input
              type="text"
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="Write a note at this timestamp..."
              aria-label="Timestamped note input"
              className="flex-1 h-10 px-3 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600/20 focus:border-sky-600"
            />
            <button
              type="submit"
              disabled={!noteInput.trim()}
              className="px-4 h-10 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              Save Note
            </button>
          </form>

          <LessonStudyGuide
            courseId={course.id}
            lesson={lesson}
            allLessons={allLessons}
            firstQuizId={firstQuiz?.id}
            isLessonCompleted={isLessonCompleted}
            onAnnounce={setLiveAnnouncement}
          />
        </div>

        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col lg:h-[min(620px,calc(100dvh-10rem))]">
          <div
            role="tablist"
            aria-label="Lesson study tools"
            className="p-2 border-b border-slate-200 bg-slate-50 grid grid-cols-2 gap-1.5"
          >
            <button
              ref={transcriptTabRef}
              id="tab-lesson-transcript"
              type="button"
              role="tab"
              tabIndex={activeTab === 'transcript' ? 0 : -1}
              aria-selected={activeTab === 'transcript'}
              aria-controls="panel-lesson-transcript"
              onClick={() => setActiveTab('transcript')}
              onKeyDown={handleTabKeyDown}
              className={`min-h-[40px] py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 ${
                activeTab === 'transcript'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Transcript ({lesson.transcript.length})</span>
            </button>
            <button
              ref={notesTabRef}
              id="tab-lesson-notes"
              type="button"
              role="tab"
              tabIndex={activeTab === 'notes' ? 0 : -1}
              aria-selected={activeTab === 'notes'}
              aria-controls="panel-lesson-notes"
              onClick={() => setActiveTab('notes')}
              onKeyDown={handleTabKeyDown}
              className={`min-h-[40px] py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 ${
                activeTab === 'notes'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <MessageSquarePlus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>My Notes ({notes.length})</span>
            </button>
          </div>

          {activeTab === 'transcript' ? (
            <LessonTranscriptPanel
              lessonTitle={lesson.title}
              transcript={lesson.transcript}
              activeSegmentId={activeSegmentId}
              onSeekTo={(seconds) => playerRef.current?.seekTo(seconds, true)}
              onSaveToNotes={handleSaveTranscriptNote}
              onAnnounce={setLiveAnnouncement}
            />
          ) : (
            <LessonNotesPanel
              notes={notes}
              onSeekTo={(seconds) => playerRef.current?.seekTo(seconds, true)}
              onUpdateNote={(noteId, text) => {
                updateNote(noteId, text);
                setLiveAnnouncement('Updated saved note.');
              }}
              onDeleteNote={(noteId) => {
                deleteNote(noteId);
                setLiveAnnouncement('Deleted saved note.');
              }}
            />
          )}
        </aside>
      </div>
    </div>
  );
}

export function LessonPlayerPage() {
  const { courseId, lessonId } = useParams<{ courseId: string; lessonId: string }>();
  const [searchParams] = useSearchParams();
  const course = getCourseById(courseId);
  const { getVideoPosition } = useProgress();

  const allLessons = useMemo(() => (course ? getAllLessonsForCourse(course) : []), [course]);
  const lessonIndex = useMemo(
    () => allLessons.findIndex((l) => l.id === lessonId),
    [allLessons, lessonId]
  );
  const lesson = lessonIndex >= 0 ? allLessons[lessonIndex] : undefined;

  if (!course || !lesson) {
    return (
      <NotFoundCard
        title="Lesson Not Found"
        description="That lesson does not exist in the selected course. Return to the course page or catalog to pick a valid lesson."
        backTo={course ? `/course/${course.id}` : '/'}
        backLabel={course ? 'Back to Course Syllabus' : 'Back to Course Catalog'}
      />
    );
  }

  const timeParam = Number(searchParams.get('t'));
  const savedPos = getVideoPosition(course.id, lesson.id);
  const initialPos =
    Number.isFinite(timeParam) && timeParam >= 0 && searchParams.has('t')
      ? timeParam
      : savedPos;

  return (
    <LessonPlayerInner
      key={`${course.id}::${lesson.id}::${searchParams.get('t') ?? ''}`}
      course={course}
      lesson={lesson}
      allLessons={allLessons}
      lessonIndex={lessonIndex}
      initialPos={initialPos}
    />
  );
}
