'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Award,
  CheckCircle2,
  Clock,
  GripVertical,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import { getCourseById } from '@/data/courses';
import { useProgress } from '@/context/ProgressContext';
import { StepBreadcrumb } from '@/components/StepBreadcrumb';
import { NotFoundCard } from '@/components/NotFoundCard';
import {
  Course,
  Quiz,
  QuizAttempt,
  QuizQuestion,
  QuizQuestionResult,
} from '@/types/lms';
import { formatTimecode } from '@/utils/format';

function buildInitialOrders(quiz: Quiz): Record<string, string[]> {
  const map: Record<string, string[]> = {};
  for (const q of quiz.questions) {
    if (q.type === 'drag-to-order') {
      map[q.id] = q.items.map((item) => item.id);
    }
  }
  return map;
}

function evaluateQuestion(
  question: QuizQuestion,
  singleChoices: Record<string, string>,
  multiChoices: Record<string, string[]>,
  orderChoices: Record<string, string[]>
): QuizQuestionResult {
  if (question.type === 'multiple-choice') {
    const selectedId = singleChoices[question.id] ?? '';
    const isCorrect = selectedId === question.correctOptionId;
    const selectedText =
      question.options.find((o) => o.id === selectedId)?.text ?? 'No answer selected';
    const correctText =
      question.options.find((o) => o.id === question.correctOptionId)?.text ?? '';

    return {
      questionId: question.id,
      prompt: question.prompt,
      type: question.type,
      isCorrect,
      userAnswerSummary: selectedText,
      correctAnswerSummary: correctText,
      explanation: question.explanation,
    };
  }

  if (question.type === 'multi-select') {
    const selectedIds = multiChoices[question.id] ?? [];
    const selectedSet = new Set(selectedIds);
    const correctSet = new Set(question.correctOptionIds);
    const isCorrect =
      selectedSet.size === correctSet.size &&
      Array.from(correctSet).every((id) => selectedSet.has(id));

    const userAnswerSummary =
      selectedIds.length > 0
        ? selectedIds
            .map((id) => question.options.find((o) => o.id === id)?.text ?? id)
            .join('; ')
        : 'No options selected';
    const correctAnswerSummary = question.correctOptionIds
      .map((id) => question.options.find((o) => o.id === id)?.text ?? id)
      .join('; ');

    return {
      questionId: question.id,
      prompt: question.prompt,
      type: question.type,
      isCorrect,
      userAnswerSummary,
      correctAnswerSummary,
      explanation: question.explanation,
    };
  }

  const currentOrder = orderChoices[question.id] ?? question.items.map((i) => i.id);
  const isCorrect =
    currentOrder.length === question.correctOrder.length &&
    currentOrder.every((id, idx) => id === question.correctOrder[idx]);

  const userAnswerSummary = currentOrder
    .map((id) => question.items.find((i) => i.id === id)?.text ?? id)
    .join(' → ');
  const correctAnswerSummary = question.correctOrder
    .map((id) => question.items.find((i) => i.id === id)?.text ?? id)
    .join(' → ');

  return {
    questionId: question.id,
    prompt: question.prompt,
    type: question.type,
    isCorrect,
    userAnswerSummary,
    correctAnswerSummary,
    explanation: question.explanation,
  };
}

function QuizEngineInner({ course, quiz }: { course: Course; quiz: Quiz }) {
  const { submitQuizAttempt, getBestQuizScore, getQuizAttempts, getCourseProgress } = useProgress();

  const [currentIdx, setCurrentIdx] = useState(0);
  const [singleChoices, setSingleChoices] = useState<Record<string, string>>({});
  const [multiChoices, setMultiChoices] = useState<Record<string, string[]>>({});
  const [orderChoices, setOrderChoices] = useState<Record<string, string[]>>(() =>
    buildInitialOrders(quiz)
  );
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, QuizQuestionResult>>({});
  const [secondsRemaining, setSecondsRemaining] = useState<number>(quiz.timeLimitSec);
  const [submittedAttempt, setSubmittedAttempt] = useState<QuizAttempt | null>(null);

  const [draggedItemId, setDraggedItemId] = useState<string | null>(null);
  const [dropTargetIndex, setDropTargetIndex] = useState<number | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  const submittedRef = useRef(false);
  const latestAnswersRef = useRef({ singleChoices, multiChoices, orderChoices, secondsRemaining });

  useEffect(() => {
    latestAnswersRef.current = { singleChoices, multiChoices, orderChoices, secondsRemaining };
  }, [singleChoices, multiChoices, orderChoices, secondsRemaining]);

  const handleSubmitQuiz = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;

    const snap = latestAnswersRef.current;
    const breakdown = quiz.questions.map((q) =>
      evaluateQuestion(q, snap.singleChoices, snap.multiChoices, snap.orderChoices)
    );
    const correctCount = breakdown.filter((b) => b.isCorrect).length;
    const totalCount = quiz.questions.length;
    const scorePercent = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
    const timeTakenSec = Math.max(1, quiz.timeLimitSec - snap.secondsRemaining);

    const attempt = submitQuizAttempt({
      courseId: course.id,
      quizId: quiz.id,
      scorePercent,
      correctCount,
      totalCount,
      passed: scorePercent >= quiz.passingScorePercent,
      timeTakenSec,
      breakdown,
    });
    setSubmittedAttempt(attempt);
    setLiveAnnouncement(
      `Quiz submitted. You scored ${scorePercent} percent, ${correctCount} of ${totalCount} correct.`
    );
  }, [course.id, quiz, submitQuizAttempt]);

  useEffect(() => {
    if (submittedAttempt) return;
    const timer = window.setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          window.setTimeout(() => handleSubmitQuiz(), 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submittedAttempt, handleSubmitQuiz]);

  const bestScore = getBestQuizScore(course.id, quiz.id);
  const pastAttempts = getQuizAttempts(course.id, quiz.id);
  const courseProgress = getCourseProgress(course.id);
  const currentQuestion = quiz.questions[currentIdx];
  const currentFeedback = currentQuestion ? checkedQuestions[currentQuestion.id] : undefined;
  const isTimerLow = secondsRemaining <= 30;

  const handleRetake = () => {
    submittedRef.current = false;
    setCurrentIdx(0);
    setSingleChoices({});
    setMultiChoices({});
    setOrderChoices(buildInitialOrders(quiz));
    setCheckedQuestions({});
    setSecondsRemaining(quiz.timeLimitSec);
    setSubmittedAttempt(null);
  };

  const handleCheckAnswer = () => {
    if (!currentQuestion) return;
    const res = evaluateQuestion(currentQuestion, singleChoices, multiChoices, orderChoices);
    setCheckedQuestions((prev) => ({
      ...prev,
      [currentQuestion.id]: res,
    }));
    setLiveAnnouncement(
      res.isCorrect
        ? 'Correct answer. Read the explanation below.'
        : 'Incorrect answer. Review the correct answer and explanation below.'
    );
  };

  const toggleMultiOption = (qId: string, optionId: string) => {
    if (checkedQuestions[qId]) return;
    setMultiChoices((prev) => {
      const existing = prev[qId] ?? [];
      const next = existing.includes(optionId)
        ? existing.filter((id) => id !== optionId)
        : [...existing, optionId];
      return { ...prev, [qId]: next };
    });
  };

  const moveOrderItem = (qId: string, fromIdx: number, toIdx: number, itemLabel?: string) => {
    if (checkedQuestions[qId]) return;
    const currentList = orderChoices[qId] ?? [];
    if (toIdx < 0 || toIdx >= currentList.length || fromIdx === toIdx) return;
    setOrderChoices((prev) => {
      const list = [...(prev[qId] ?? [])];
      if (toIdx < 0 || toIdx >= list.length || fromIdx === toIdx) return prev;
      const [moved] = list.splice(fromIdx, 1);
      list.splice(toIdx, 0, moved);
      return { ...prev, [qId]: list };
    });
    if (itemLabel) {
      setLiveAnnouncement(
        `Moved ${itemLabel} to position ${toIdx + 1} of ${currentList.length}.`
      );
    }
  };

  const firstLessonId = course.modules[0]?.lessons[0]?.id;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div role="status" aria-live="polite" className="sr-only">
        {liveAnnouncement}
      </div>
      {!submittedAttempt && secondsRemaining === 30 && (
        <div role="alert" className="sr-only">
          30 seconds remaining in this quiz.
        </div>
      )}

      <StepBreadcrumb
        trail={[
          { label: 'Browse Courses', to: '/' },
          { label: course.title, to: `/course/${course.id}` },
          { label: quiz.title },
        ]}
        activeStage={3}
        stageHint="Answer each question and use Check Answer for instant feedback, or submit when finished."
        courseId={course.id}
        firstLessonId={firstLessonId}
        quizId={quiz.id}
      />

      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-sky-700">{course.title}</p>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            {quiz.title}
          </h1>
          <p className="text-xs text-slate-500">
            Score needed to pass: {quiz.passingScorePercent}%
            {bestScore !== null && ` · Your best score: ${bestScore}%`}
          </p>
        </div>

        {!submittedAttempt && (
          <div
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border font-mono-tabular text-sm font-semibold self-start sm:self-center ${
              isTimerLow
                ? 'bg-rose-50 border-rose-200 text-rose-700'
                : 'bg-slate-50 border-slate-200 text-slate-900'
            }`}
            role="timer"
            aria-live="off"
          >
            {isTimerLow ? (
              <AlertTriangle className="w-4 h-4 text-rose-600" />
            ) : (
              <Clock className="w-4 h-4 text-slate-500" />
            )}
            <span>{formatTimecode(secondsRemaining)}</span>
            {isTimerLow && <span className="text-xs font-sans">Time Low</span>}
          </div>
        )}
      </div>

      {submittedAttempt ? (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-sm font-semibold">
                {submittedAttempt.passed ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span className="text-emerald-700">Assessment Passed</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-rose-600" />
                    <span className="text-rose-700">Needs Review (Below {quiz.passingScorePercent}%)</span>
                  </>
                )}
              </div>
              <div className="font-display text-4xl font-bold font-mono-tabular text-slate-900">
                {submittedAttempt.scorePercent}%
              </div>
              <p className="text-sm text-slate-600">
                {submittedAttempt.correctCount} of {submittedAttempt.totalCount} questions correct ·
                Completed in{' '}
                <span className="font-mono-tabular">
                  {formatTimecode(submittedAttempt.timeTakenSec)}
                </span>
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-3">
              <div className="inline-flex items-center gap-2 text-xs text-slate-600 bg-slate-50 border border-slate-200 px-3 py-2 rounded-lg">
                <Trophy className="w-4 h-4 text-amber-500" />
                <span>
                  Best Score:{' '}
                  <strong className="font-mono-tabular text-slate-900">
                    {bestScore ?? submittedAttempt.scorePercent}%
                  </strong>
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {courseProgress.isCompleted && (
                  <Link
                    to={`/certificate/${course.id}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors"
                  >
                    <Award className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>View Certificate</span>
                  </Link>
                )}
                <button
                  type="button"
                  onClick={handleRetake}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retake Quiz</span>
                </button>
                <Link
                  to={`/course/${course.id}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <span>Return to Course</span>
                </Link>
              </div>
              {submittedAttempt.passed && !courseProgress.isCompleted && (
                <p className="text-xs text-slate-600">
                  Finish the remaining{' '}
                  <span className="font-mono-tabular font-semibold text-slate-900">
                    {courseProgress.totalLessons - courseProgress.completedLessons}
                  </span>{' '}
                  video topic(s) to unlock your Certificate.
                </p>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Question-by-Question Breakdown
            </h2>
            {submittedAttempt.breakdown.map((item, idx) => (
              <div
                key={item.questionId}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-xs font-mono-tabular text-slate-500">
                      Question {idx + 1} ·{' '}
                      {item.type === 'multiple-choice'
                        ? 'Multiple Choice'
                        : item.type === 'multi-select'
                          ? 'Multi-Select'
                          : 'Ordering'}
                    </span>
                    <h3 className="text-sm font-semibold text-slate-900">{item.prompt}</h3>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold shrink-0 ${
                      item.isCorrect ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {item.isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Correct</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" />
                        <span>Incorrect</span>
                      </>
                    )}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2 border-t border-slate-100">
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                    <div className="font-semibold text-slate-500">Your Answer</div>
                    <div className="text-slate-900 leading-relaxed">{item.userAnswerSummary}</div>
                  </div>
                  <div className="p-3 rounded-lg bg-emerald-50/60 border border-emerald-200 space-y-1">
                    <div className="font-semibold text-emerald-800">Correct Answer</div>
                    <div className="text-slate-900 leading-relaxed">{item.correctAnswerSummary}</div>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{item.explanation}</p>
              </div>
            ))}
          </div>

          {pastAttempts.length > 1 && (
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <h3 className="font-display text-sm font-bold text-slate-900">
                Recent Attempts ({pastAttempts.length})
              </h3>
              <div className="divide-y divide-slate-100">
                {pastAttempts.slice(0, 5).map((att) => (
                  <div
                    key={att.id}
                    className="py-2 flex items-center justify-between text-xs text-slate-600"
                  >
                    <span>
                      {new Date(att.completedAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                    <span className="font-mono-tabular font-semibold text-slate-900">
                      {att.scorePercent}% ({att.correctCount}/{att.totalCount}) ·{' '}
                      {att.passed ? 'Passed' : 'Not Passed'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        currentQuestion && (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-mono-tabular font-medium text-slate-600">
                Question {currentIdx + 1} of {quiz.questions.length}
              </span>
              <div className="flex items-center gap-1" role="navigation" aria-label="Question selector">
                {quiz.questions.map((q, idx) => {
                  const checked = checkedQuestions[q.id];
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIdx(idx)}
                      aria-label={`Question ${idx + 1} of ${quiz.questions.length}`}
                      aria-current={idx === currentIdx ? 'step' : undefined}
                      className="min-h-[36px] px-1 flex items-center cursor-pointer rounded"
                    >
                      <span
                        className={`h-2.5 rounded-full transition-all block ${
                          idx === currentIdx
                            ? 'w-8 bg-slate-900'
                            : checked
                              ? checked.isCorrect
                                ? 'w-4 bg-emerald-500'
                                : 'w-4 bg-rose-500'
                              : 'w-4 bg-slate-200 hover:bg-slate-300'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-medium text-sky-700">
                  {currentQuestion.type === 'multiple-choice'
                    ? 'Multiple Choice · Choose one answer'
                    : currentQuestion.type === 'multi-select'
                      ? 'Multi-Select · Check all answers that apply'
                      : 'Order Steps · Drag items or use the Move Up and Move Down buttons'}
                </div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                  {currentQuestion.prompt}
                </h2>
              </div>

              {currentQuestion.type === 'multiple-choice' && (
                <div className="space-y-2.5" role="radiogroup" aria-label={currentQuestion.prompt}>
                  {currentQuestion.options.map((opt) => {
                    const selected = singleChoices[currentQuestion.id] === opt.id;
                    const locked = Boolean(currentFeedback);
                    const isCorrectOpt = opt.id === currentQuestion.correctOptionId;

                    let borderClass = 'border-slate-200 hover:border-slate-300 bg-white';
                    if (locked) {
                      if (isCorrectOpt) borderClass = 'border-emerald-500 bg-emerald-50/70';
                      else if (selected) borderClass = 'border-rose-400 bg-rose-50/70';
                    } else if (selected) {
                      borderClass = 'border-sky-600 bg-sky-50/60';
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={locked}
                        onClick={() =>
                          setSingleChoices((prev) => ({
                            ...prev,
                            [currentQuestion.id]: opt.id,
                          }))
                        }
                        role="radio"
                        aria-checked={selected}
                        className={`w-full text-left p-4 rounded-xl border flex items-center gap-3 transition-colors ${borderClass} ${
                          locked ? 'cursor-default' : 'cursor-pointer'
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                            selected
                              ? 'border-sky-600 bg-sky-600'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          {selected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </span>
                        <span className="text-sm text-slate-800">{opt.text}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {currentQuestion.type === 'multi-select' && (
                <div className="space-y-2.5" role="group" aria-label={currentQuestion.prompt}>
                  {currentQuestion.options.map((opt) => {
                    const selected = (multiChoices[currentQuestion.id] ?? []).includes(opt.id);
                    const locked = Boolean(currentFeedback);
                    const isCorrectOpt = currentQuestion.correctOptionIds.includes(opt.id);

                    let borderClass = 'border-slate-200 hover:border-slate-300 bg-white';
                    if (locked) {
                      if (isCorrectOpt) borderClass = 'border-emerald-500 bg-emerald-50/70';
                      else if (selected) borderClass = 'border-rose-400 bg-rose-50/70';
                    } else if (selected) {
                      borderClass = 'border-sky-600 bg-sky-50/60';
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={locked}
                        onClick={() => toggleMultiOption(currentQuestion.id, opt.id)}
                        role="checkbox"
                        aria-checked={selected}
                        className={`w-full text-left p-4 rounded-xl border flex items-center gap-3 transition-colors ${borderClass} ${
                          locked ? 'cursor-default' : 'cursor-pointer'
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                            selected
                              ? 'border-sky-600 bg-sky-600 text-white'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          {selected && <span className="text-[11px] font-bold">✓</span>}
                        </span>
                        <span className="text-sm text-slate-800">{opt.text}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {currentQuestion.type === 'drag-to-order' && (
                <div className="space-y-2">
                  {(orderChoices[currentQuestion.id] ?? []).map((itemId, idx, arr) => {
                    const itemObj = currentQuestion.items.find((i) => i.id === itemId);
                    if (!itemObj) return null;
                    const locked = Boolean(currentFeedback);
                    const isCorrectSlot =
                      locked && currentQuestion.correctOrder[idx] === itemId;
                    const showDropLine =
                      dropTargetIndex === idx && draggedItemId && draggedItemId !== itemId;

                    return (
                      <div key={itemId} className="space-y-1">
                        {showDropLine && (
                          <div className="h-1 rounded-full bg-sky-500 transition-all" />
                        )}
                        <div
                          draggable={!locked}
                          onDragStart={(e) => {
                            if (locked) return;
                            setDraggedItemId(itemId);
                            e.dataTransfer.effectAllowed = 'move';
                          }}
                          onDragOver={(e) => {
                            if (locked) return;
                            e.preventDefault();
                            setDropTargetIndex(idx);
                          }}
                          onDragLeave={() => {
                            if (dropTargetIndex === idx) setDropTargetIndex(null);
                          }}
                          onDrop={(e) => {
                            e.preventDefault();
                            if (locked || !draggedItemId) return;
                            const fromIdx = arr.indexOf(draggedItemId);
                            if (fromIdx !== -1) {
                              const draggedObj = currentQuestion.items.find((i) => i.id === draggedItemId);
                              moveOrderItem(currentQuestion.id, fromIdx, idx, draggedObj?.text);
                            }
                            setDraggedItemId(null);
                            setDropTargetIndex(null);
                          }}
                          onDragEnd={() => {
                            setDraggedItemId(null);
                            setDropTargetIndex(null);
                          }}
                          className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-colors ${
                            locked
                              ? isCorrectSlot
                                ? 'border-emerald-500 bg-emerald-50/70'
                                : 'border-rose-400 bg-rose-50/70'
                              : draggedItemId === itemId
                                ? 'border-sky-400 bg-sky-50 opacity-75'
                                : 'border-slate-200 bg-white hover:border-slate-300'
                          } ${locked ? '' : 'cursor-grab active:cursor-grabbing'}`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <GripVertical className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                            <span className="font-mono-tabular text-xs font-semibold text-slate-500 w-5 shrink-0">
                              {idx + 1}.
                            </span>
                            <span className="text-sm text-slate-800">{itemObj.text}</span>
                          </div>

                          {!locked && (
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() =>
                                  moveOrderItem(currentQuestion.id, idx, idx - 1, itemObj.text)
                                }
                                aria-label={`Move "${itemObj.text}" up`}
                                title="Move up"
                                className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                              >
                                <ArrowUp className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                disabled={idx === arr.length - 1}
                                onClick={() =>
                                  moveOrderItem(currentQuestion.id, idx, idx + 1, itemObj.text)
                                }
                                aria-label={`Move "${itemObj.text}" down`}
                                title="Move down"
                                className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                              >
                                <ArrowDown className="w-4 h-4" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {currentFeedback && (
                <div
                  className={`p-4 rounded-xl border space-y-1.5 ${
                    currentFeedback.isCorrect
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-rose-50 border-rose-200 text-rose-950'
                  }`}
                >
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    {currentFeedback.isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                        <span>Correct Answer</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-rose-700" />
                        <span>Incorrect Answer</span>
                      </>
                    )}
                  </div>
                  <p className="text-xs leading-relaxed opacity-90">
                    {currentFeedback.explanation}
                  </p>
                  {!currentFeedback.isCorrect && (
                    <p className="text-xs font-medium pt-1">
                      Correct answer: {currentFeedback.correctAnswerSummary}
                    </p>
                  )}
                </div>
              )}

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={currentIdx === 0}
                    onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous</span>
                  </button>

                  {!currentFeedback && (
                    <button
                      type="button"
                      onClick={handleCheckAnswer}
                      className="px-4 py-2 rounded-lg border border-sky-600 text-sky-700 text-xs font-semibold hover:bg-sky-50 transition-colors cursor-pointer"
                    >
                      Check Answer
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {currentIdx < quiz.questions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setCurrentIdx((i) => Math.min(quiz.questions.length - 1, i + 1))}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      <span>Next Question</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSubmitQuiz}
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 transition-colors cursor-pointer"
                    >
                      <span>Submit Quiz</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
}

export function QuizPage() {
  const { courseId, quizId } = useParams<{ courseId: string; quizId: string }>();
  const course = getCourseById(courseId);
  const quiz = useMemo(
    () => course?.quizzes.find((q) => q.id === quizId),
    [course, quizId]
  );

  if (!course || !quiz) {
    return (
      <NotFoundCard
        title="Quiz Not Found"
        description="The requested quiz could not be located. Return to the course syllabus to pick an active assessment."
        backTo={course ? `/course/${course.id}` : '/'}
        backLabel={course ? 'Back to Course Syllabus' : 'Back to Course Catalog'}
      />
    );
  }

  return <QuizEngineInner key={`${course.id}::${quiz.id}`} course={course} quiz={quiz} />;
}
