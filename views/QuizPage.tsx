'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AlertTriangle, Clock } from 'lucide-react';
import { getCourseById } from '@/data/courses';
import { useProgress } from '@/context/ProgressContext';
import { getWorkspaceKey } from '@/context/progressSeed';
import { StepBreadcrumb } from '@/components/StepBreadcrumb';
import { NotFoundCard } from '@/components/NotFoundCard';
import { QuizQuestionCard } from '@/components/quiz/QuizQuestionCard';
import { QuizResultsView } from '@/components/quiz/QuizResultsView';
import { buildInitialOrders, evaluateQuestion } from '@/utils/quizEvaluation';
import { Course, Quiz, QuizAttempt, QuizQuestionResult } from '@/types/lms';
import { formatTimecode } from '@/utils/format';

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
    let submitTimeout: number | undefined;
    const timer = window.setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          submitTimeout = window.setTimeout(() => handleSubmitQuiz(), 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      window.clearInterval(timer);
      if (submitTimeout !== undefined) window.clearTimeout(submitTimeout);
    };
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
          { label: 'Courses', to: '/' },
          { label: course.title, to: `/course/${course.id}` },
          { label: quiz.title },
        ]}
        activeStage={3}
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
            Pass at {quiz.passingScorePercent}%
            {bestScore !== null && ` · Best score: ${bestScore}%`}
          </p>
        </div>

        {!submittedAttempt && (
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border font-mono tabular-nums text-sm font-semibold self-start sm:self-center ${
              isTimerLow
                ? 'bg-rose-50 border-rose-200 text-rose-700'
                : 'bg-slate-50 border-slate-200 text-slate-900'
            }`}
            role="timer"
            aria-live="off"
          >
            {isTimerLow ? (
              <AlertTriangle className="w-4 h-4 text-rose-600" aria-hidden="true" />
            ) : (
              <Clock className="w-4 h-4 text-slate-500" aria-hidden="true" />
            )}
            <span>{formatTimecode(secondsRemaining)}</span>
            {isTimerLow && <span className="text-xs font-sans">Time Low</span>}
          </div>
        )}
      </div>

      {submittedAttempt ? (
        <QuizResultsView
          courseId={course.id}
          passingScorePercent={quiz.passingScorePercent}
          attempt={submittedAttempt}
          bestScore={bestScore}
          pastAttempts={pastAttempts}
          courseProgress={courseProgress}
          onRetake={handleRetake}
        />
      ) : (
        currentQuestion && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-mono tabular-nums font-medium text-slate-600">
                Question {currentIdx + 1} of {quiz.questions.length}
              </span>
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="navigation"
                aria-label="Question selector"
              >
                {quiz.questions.map((q, idx) => {
                  const checked = checkedQuestions[q.id];
                  const isCurrent = idx === currentIdx;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIdx(idx)}
                      aria-label={`Question ${idx + 1} of ${quiz.questions.length}`}
                      aria-current={isCurrent ? 'step' : undefined}
                      className={`w-8 h-8 rounded-lg text-xs font-mono tabular-nums font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 ${
                        isCurrent
                          ? 'bg-slate-900 text-white'
                          : checked
                            ? checked.isCorrect
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                              : 'bg-rose-100 text-rose-800 border border-rose-200'
                            : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            <QuizQuestionCard
              question={currentQuestion}
              currentIdx={currentIdx}
              totalQuestions={quiz.questions.length}
              selectedSingle={singleChoices[currentQuestion.id]}
              selectedMulti={multiChoices[currentQuestion.id] ?? []}
              orderedIds={orderChoices[currentQuestion.id] ?? []}
              feedback={currentFeedback}
              onSelectSingle={(optionId) =>
                setSingleChoices((prev) => ({
                  ...prev,
                  [currentQuestion.id]: optionId,
                }))
              }
              onToggleMulti={(optionId) => toggleMultiOption(currentQuestion.id, optionId)}
              onMoveOrderItem={(fromIdx, toIdx, label) =>
                moveOrderItem(currentQuestion.id, fromIdx, toIdx, label)
              }
              onPrev={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              onNext={() => setCurrentIdx((i) => Math.min(quiz.questions.length - 1, i + 1))}
              onCheckAnswer={handleCheckAnswer}
              onSubmitQuiz={handleSubmitQuiz}
            />
          </div>
        )
      )}
    </div>
  );
}

export function QuizPage() {
  const { courseId, quizId } = useParams<{ courseId: string; quizId: string }>();
  const { state } = useProgress();
  const workspaceKey = getWorkspaceKey(state.learnerProfile);
  const course = getCourseById(courseId);
  const quiz = useMemo(
    () => course?.quizzes.find((q) => q.id === quizId),
    [course, quizId]
  );

  if (!course || !quiz || quiz.questions.length === 0) {
    return (
      <NotFoundCard
        title="Quiz Not Found"
        description="The requested quiz could not be located. Return to the course syllabus to pick an active assessment."
        backTo={course ? `/course/${course.id}` : '/'}
        backLabel={course ? 'Back to Course Syllabus' : 'Back to Course Catalog'}
      />
    );
  }

  return (
    <QuizEngineInner
      key={`${workspaceKey}::${course.id}::${quiz.id}`}
      course={course}
      quiz={quiz}
    />
  );
}
