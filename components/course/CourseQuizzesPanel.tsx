'use client';

import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ClipboardCheck } from 'lucide-react';
import { Course, QuizAttempt } from '@/types/lms';
import { CourseProgressSummary } from '@/context/ProgressContext';

interface CourseQuizzesPanelProps {
  course: Course;
  progress: CourseProgressSummary;
  allTopicsCompleted: boolean;
  getBestQuizScore: (courseId: string, quizId: string) => number | null;
  getQuizAttempts: (courseId: string, quizId: string) => QuizAttempt[];
  onReturnToVideos: () => void;
}

export function CourseQuizzesPanel({
  course,
  progress,
  allTopicsCompleted,
  getBestQuizScore,
  getQuizAttempts,
  onReturnToVideos,
}: CourseQuizzesPanelProps) {
  return (
    <section
      id="panel-course-quizzes"
      role="tabpanel"
      aria-labelledby="tab-course-quizzes"
      className="space-y-5"
    >
      <div>
        <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
          Course Quizzes
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Pass the quiz with {course.quizzes[0]?.passingScorePercent ?? 70}% or higher to unlock
          your certificate.
        </p>
      </div>

      {!allTopicsCompleted && (
        <div className="rounded-xl border bg-sky-50/70 border-sky-200 text-slate-900 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-slate-700">
            You&apos;ve completed{' '}
            <strong className="font-mono tabular-nums">
              {progress.completedLessons} of {progress.totalLessons}
            </strong>{' '}
            video lessons. You can finish watching first or try the quiz anytime.
          </p>
          <button
            type="button"
            onClick={onReturnToVideos}
            className="min-h-[36px] px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            Back to Videos
          </button>
        </div>
      )}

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
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <ClipboardCheck className="w-5 h-5" aria-hidden="true" />
                    )}
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-base font-bold text-slate-900">
                      {quiz.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600">{quiz.description}</p>
                    <div className="text-xs text-slate-500 font-mono tabular-nums pt-1">
                      {quiz.questions.length} questions (Multiple Choice · Multi-Select · Ordering)
                      {' · '}
                      {Math.round(quiz.timeLimitSec / 60)} min · Pass at {quiz.passingScorePercent}%
                      {bestScore !== null && ` · Best score: ${bestScore}%`}
                    </div>
                  </div>
                </div>

                <Link
                  to={`/quiz/${course.id}/${quiz.id}`}
                  className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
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
                          className={`font-mono tabular-nums font-semibold ${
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
  );
}
