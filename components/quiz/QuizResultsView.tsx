'use client';

import React from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { QuizAttempt } from '@/types/lms';
import { CourseProgressSummary } from '@/context/ProgressContext';
import { formatTimecode } from '@/utils/format';

interface QuizResultsViewProps {
  courseId: string;
  passingScorePercent: number;
  attempt: QuizAttempt;
  bestScore: number | null;
  pastAttempts: QuizAttempt[];
  courseProgress: CourseProgressSummary;
  onRetake: () => void;
}

export function QuizResultsView({
  courseId,
  passingScorePercent,
  attempt,
  bestScore,
  pastAttempts,
  courseProgress,
  onRetake,
}: QuizResultsViewProps) {
  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-sm font-semibold">
            {attempt.passed ? (
              <>
                <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-hidden="true" />
                <span className="text-emerald-700">Assessment Passed</span>
              </>
            ) : (
              <>
                <XCircle className="w-5 h-5 text-rose-600" aria-hidden="true" />
                <span className="text-rose-700">Needs Review (Below {passingScorePercent}%)</span>
              </>
            )}
          </div>
          <div className="font-display text-4xl font-bold font-mono tabular-nums text-slate-900">
            {attempt.scorePercent}%
          </div>
          <p className="text-sm text-slate-600">
            {attempt.correctCount} of {attempt.totalCount} questions correct · Completed in{' '}
            <span className="font-mono tabular-nums">{formatTimecode(attempt.timeTakenSec)}</span>
          </p>
        </div>

        <div className="flex flex-col sm:items-end gap-3">
          <div className="inline-flex items-center gap-2 text-xs text-slate-600 bg-slate-50 border border-slate-200 px-3 py-2 rounded-lg">
            <Trophy className="w-4 h-4 text-amber-500" aria-hidden="true" />
            <span>
              Best Score:{' '}
              <strong className="font-mono tabular-nums text-slate-900">
                {bestScore ?? attempt.scorePercent}%
              </strong>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {courseProgress.isCompleted && (
              <Link
                to={`/certificate/${courseId}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
              >
                <Award className="w-3.5 h-3.5" aria-hidden="true" />
                <span>View Certificate</span>
              </Link>
            )}
            <button
              type="button"
              onClick={onRetake}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Retake Quiz</span>
            </button>
            <Link
              to={`/course/${courseId}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              <span>Return to Course</span>
            </Link>
          </div>
          {attempt.passed && !courseProgress.isCompleted && (
            <p className="text-xs text-slate-600">
              Finish the remaining{' '}
              <span className="font-mono tabular-nums font-semibold text-slate-900">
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
        {attempt.breakdown.map((item, idx) => (
          <div
            key={item.questionId}
            className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-mono tabular-nums text-slate-500">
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
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Correct</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4" aria-hidden="true" />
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
                <span className="font-mono tabular-nums font-semibold text-slate-900">
                  {att.scorePercent}% ({att.correctCount}/{att.totalCount}) ·{' '}
                  {att.passed ? 'Passed' : 'Not Passed'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
