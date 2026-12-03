'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Edit3,
  FileText,
  MessageSquarePlus,
  Trash2,
  Check,
  Copy,
  X,
} from 'lucide-react';
import { getAllLessonsForCourse, getCourseById } from '@/data/courses';
import { useProgress } from '@/context/ProgressContext';
import { VideoPlayer, VideoPlayerHandle } from '@/components/VideoPlayer';
import { StepBreadcrumb } from '@/components/StepBreadcrumb';
import { NotFoundCard } from '@/components/NotFoundCard';
import { Course, Lesson } from '@/types/lms';
import { formatTimecode } from '@/utils/format';

type LessonWithModule = Lesson & { moduleId: string; moduleTitle: string };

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
  const transcriptContainerRef = useRef<HTMLDivElement>(null);
  const activeSegmentRef = useRef<HTMLButtonElement>(null);
  const userScrolledUntilRef = useRef<number>(0);
  const isProgrammaticScrollRef = useRef(false);
  const autoCompletedRef = useRef(false);

  const [activeTab, setActiveTab] = useState<'transcript' | 'notes'>('transcript');
  const [liveTimeSec, setLiveTimeSec] = useState(initialPos);
  const [noteInput, setNoteInput] = useState('');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');
  const [copiedSnippetIdx, setCopiedSnippetIdx] = useState<number | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');
  const copyResetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyResetTimerRef.current) {
        window.clearTimeout(copyResetTimerRef.current);
      }
    };
  }, []);

  const handleCopySnippet = async (code: string, idx: number) => {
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
      setCopiedSnippetIdx(idx);
      setLiveAnnouncement('Code example copied to clipboard.');
      if (copyResetTimerRef.current) window.clearTimeout(copyResetTimerRef.current);
      copyResetTimerRef.current = window.setTimeout(() => setCopiedSnippetIdx(null), 1800);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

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

  const activeSegmentId = useMemo(() => {
    const match = lesson.transcript.find(
      (seg) => liveTimeSec >= seg.startSec && liveTimeSec < seg.endSec
    );
    return match?.id ?? null;
  }, [lesson.transcript, liveTimeSec]);

  useEffect(() => {
    if (activeTab !== 'transcript' || !activeSegmentId) return;
    if (Date.now() < userScrolledUntilRef.current) return;

    const container = transcriptContainerRef.current;
    const activeEl = activeSegmentRef.current;
    if (!container || !activeEl) return;

    const containerRect = container.getBoundingClientRect();
    const elRect = activeEl.getBoundingClientRect();
    const offsetInside = elRect.top - containerRect.top;
    const targetTop = container.scrollTop + offsetInside - container.clientHeight * 0.35;

    isProgrammaticScrollRef.current = true;
    container.scrollTo({
      top: Math.max(0, targetTop),
      behavior: 'smooth',
    });
    window.setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, 350);
  }, [activeSegmentId, activeTab]);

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

  const handleSaveEdit = (noteId: string) => {
    if (!editingText.trim()) return;
    updateNote(noteId, editingText);
    setLiveAnnouncement('Updated saved note.');
    setEditingNoteId(null);
    setEditingText('');
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div role="status" aria-live="polite" className="sr-only">
        {liveAnnouncement}
      </div>

      <StepBreadcrumb
        trail={[
          { label: 'Browse Courses', to: '/' },
          { label: course.title, to: `/course/${course.id}` },
          { label: `Lesson ${lessonIndex + 1} of ${allLessons.length}` },
        ]}
        activeStage={2}
        stageHint="Watch the video lesson, click any transcript line to jump to that moment, and save timestamped notes."
        courseId={course.id}
        firstLessonId={allLessons[0]?.id}
        quizId={firstQuiz?.id}
      />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="space-y-1 min-w-0">
          <p className="text-xs font-medium text-sky-700">{lesson.moduleTitle}</p>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900 truncate">
            {lesson.title}
          </h1>
          <p className="text-xs text-slate-500 font-mono-tabular">
            Lesson {lessonIndex + 1} of {allLessons.length} · {lesson.transcript.length} transcript lines · {lesson.objectives.length} learning goals
          </p>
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
            className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
                <span>Mark as Complete</span>
              </>
            )}
          </button>

          {prevLesson && (
            <Link
              to={`/learn/${course.id}/${prevLesson.id}`}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Previous Lesson</span>
            </Link>
          )}

          {nextLesson ? (
            <Link
              to={`/learn/${course.id}/${nextLesson.id}`}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Next Lesson</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          ) : firstQuiz ? (
            <Link
              to={`/quiz/${course.id}/${firstQuiz.id}`}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg bg-sky-600 text-white text-xs font-medium hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0"
            >
              <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Take Course Quiz</span>
            </Link>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-5">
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
            className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
          >
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-slate-100 text-slate-800 text-xs font-mono-tabular font-medium shrink-0 self-start sm:self-center">
              <MessageSquarePlus className="w-3.5 h-3.5 text-sky-700" />
              <span>{formatTimecode(liveTimeSec)}</span>
            </div>
            <input
              type="text"
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="Add a timestamped note at the current video moment (press Enter to save)..."
              aria-label="Timestamped note input"
              className="flex-1 h-10 px-3 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600/20 focus:border-sky-600"
            />
            <button
              type="submit"
              disabled={!noteInput.trim()}
              className="px-4 h-10 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Save Note
            </button>
          </form>

          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-6">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-base font-bold text-slate-900">Lesson Study Guide</h2>
                <span className="text-xs text-slate-500 font-mono-tabular">
                  {lesson.objectives.length} objectives · {lesson.conceptNotes.length} technical notes · {lesson.keyTakeaways.length} takeaways
                </span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{lesson.summary}</p>
            </div>

            {lesson.objectives.length > 0 && (
              <div className="pt-4 border-t border-slate-100 space-y-2">
                <h3 className="text-xs font-semibold text-slate-800">Learning Objectives</h3>
                <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-4 leading-relaxed">
                  {lesson.objectives.map((obj, idx) => (
                    <li key={idx}>{obj}</li>
                  ))}
                </ul>
              </div>
            )}

            {lesson.conceptNotes.length > 0 && (
              <div className="pt-4 border-t border-slate-100 space-y-4">
                <h3 className="text-xs font-semibold text-slate-800">Technical Concepts &amp; Edge Cases</h3>
                <div className="space-y-4">
                  {lesson.conceptNotes.map((concept, idx) => (
                    <div key={idx} className="space-y-2">
                      <h4 className="text-sm font-semibold text-slate-900">{concept.heading}</h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {concept.body}
                      </p>
                      {concept.codeSnippet && (
                        <div className="rounded-lg overflow-hidden border border-slate-800 bg-slate-900">
                          <div className="flex items-center justify-between px-3.5 py-2 bg-slate-950/70 border-b border-slate-800">
                            <span className="text-[11px] font-mono-tabular text-slate-400">
                              Code Example
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopySnippet(concept.codeSnippet!, idx)}
                              aria-label="Copy code snippet"
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-100 transition-colors cursor-pointer"
                            >
                              {copiedSnippetIdx === idx ? (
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
                  ))}
                </div>
              </div>
            )}

            {lesson.keyTakeaways.length > 0 && (
              <div className="pt-4 border-t border-slate-100 space-y-2.5">
                <h3 className="text-xs font-semibold text-slate-800">
                  4-Point Technical Summary
                </h3>
                <ol className="space-y-2">
                  {lesson.keyTakeaways.slice(0, 4).map((takeaway, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed"
                    >
                      <span className="font-mono-tabular text-[11px] font-semibold text-sky-700 mt-0.5 shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="text-xs font-semibold text-slate-700">Module Lessons</h3>
                {firstQuiz && (
                  <Link
                    to={`/quiz/${course.id}/${firstQuiz.id}`}
                    className="text-xs font-medium text-sky-700 hover:underline inline-flex items-center gap-1"
                  >
                    <ClipboardCheck className="w-3.5 h-3.5" />
                    <span>Go to Course Quiz</span>
                  </Link>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {allLessons.map((item, idx) => {
                  const isCurrent = item.id === lesson.id;
                  const itemDone = isLessonCompleted(course.id, item.id);
                  return (
                    <Link
                      key={item.id}
                      to={`/learn/${course.id}/${item.id}`}
                      className={`px-3 py-2.5 rounded-lg border text-xs flex items-center justify-between gap-2 transition-colors ${
                        isCurrent
                          ? 'bg-sky-50 border-sky-200 text-sky-900 font-semibold'
                          : 'bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="truncate">
                        {idx + 1}. {item.title}
                      </span>
                      {itemDone ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <span className="font-mono-tabular text-slate-400 shrink-0">
                          {formatTimecode(item.durationSec)}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col lg:h-[620px]">
          <div
            role="tablist"
            aria-label="Lesson study tools"
            className="p-2 border-b border-slate-200 bg-slate-50 grid grid-cols-2 gap-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'transcript'}
              onClick={() => setActiveTab('transcript')}
              className={`min-h-[40px] py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'transcript'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Transcript ({lesson.transcript.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'notes'}
              onClick={() => setActiveTab('notes')}
              className={`min-h-[40px] py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'notes'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <MessageSquarePlus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>My Notes ({notes.length})</span>
            </button>
          </div>

          {activeTab === 'transcript' && (
            <div
              ref={transcriptContainerRef}
              onScroll={() => {
                if (!isProgrammaticScrollRef.current) {
                  userScrolledUntilRef.current = Date.now() + 4000;
                }
              }}
              onWheel={() => {
                userScrolledUntilRef.current = Date.now() + 4000;
              }}
              onTouchMove={() => {
                userScrolledUntilRef.current = Date.now() + 4000;
              }}
              className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-1.5 max-h-[460px] lg:max-h-none"
              aria-label="Synchronized lesson transcript"
            >
              {lesson.transcript.map((seg) => {
                const isActive = seg.id === activeSegmentId;
                return (
                  <button
                    key={seg.id}
                    ref={isActive ? activeSegmentRef : null}
                    type="button"
                    onClick={() => playerRef.current?.seekTo(seg.startSec, true)}
                    className={`w-full text-left p-2.5 rounded-lg flex items-start gap-2.5 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-sky-50 border border-sky-200 text-slate-900'
                        : 'hover:bg-slate-50 border border-transparent text-slate-600'
                    }`}
                  >
                    <span
                      className={`font-mono-tabular text-xs mt-0.5 shrink-0 ${
                        isActive ? 'text-sky-700 font-semibold' : 'text-slate-400'
                      }`}
                    >
                      {formatTimecode(seg.startSec)}
                    </span>
                    <span className={`text-xs leading-relaxed ${isActive ? 'font-medium' : ''}`}>
                      {seg.text}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {activeTab === 'notes' && (
            <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-3 max-h-[460px] lg:max-h-none">
              {notes.length === 0 ? (
                <div className="py-12 px-4 text-center space-y-2">
                  <p className="text-sm font-medium text-slate-700">No notes for this lesson yet</p>
                  <p className="text-xs text-slate-500">
                    Use the note input below the video to bookmark key timestamps as you watch.
                  </p>
                </div>
              ) : (
                notes.map((note) => {
                  const isEditing = editingNoteId === note.id;
                  return (
                    <div
                      key={note.id}
                      className="p-3 rounded-lg border border-slate-200 bg-slate-50/70 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => playerRef.current?.seekTo(note.timestampSec, true)}
                          aria-label={`Jump video to ${formatTimecode(note.timestampSec)}`}
                          className="inline-flex items-center gap-1 min-h-[34px] px-2.5 py-1 rounded bg-sky-100 text-sky-800 hover:bg-sky-200 text-xs font-mono-tabular font-semibold transition-colors cursor-pointer"
                          title="Jump video to this moment"
                        >
                          <span>Jump to {formatTimecode(note.timestampSec)}</span>
                        </button>

                        {!isEditing && (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingNoteId(note.id);
                                setEditingText(note.text);
                              }}
                              aria-label="Edit note"
                              className="w-9 h-9 rounded flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-white transition-colors cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                deleteNote(note.id);
                                setLiveAnnouncement('Deleted saved note.');
                              }}
                              aria-label="Delete note"
                              className="w-9 h-9 rounded flex items-center justify-center text-slate-500 hover:text-rose-700 hover:bg-white transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>

                      {isEditing ? (
                        <div className="space-y-2">
                          <textarea
                            value={editingText}
                            onChange={(e) => setEditingText(e.target.value)}
                            rows={3}
                            aria-label="Edit note text"
                            className="w-full p-2 rounded-md border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600/20 focus:border-sky-600"
                          />
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingNoteId(null);
                                setEditingText('');
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 bg-white text-xs text-slate-600 hover:bg-slate-50 cursor-pointer"
                            >
                              <X className="w-3 h-3" />
                              <span>Cancel</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSaveEdit(note.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 cursor-pointer"
                            >
                              <Check className="w-3 h-3" />
                              <span>Save</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-xs text-slate-700 leading-relaxed">{note.text}</p>
                      )}
                    </div>
                  );
                })
              )}
            </div>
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
  const initialPos = Number.isFinite(timeParam) && timeParam >= 0 && searchParams.has('t')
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
