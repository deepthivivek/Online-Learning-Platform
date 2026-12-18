'use client';

import React from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, ClipboardCheck, Trophy } from 'lucide-react';
import { COURSES } from '@/data/courses';
import { Course, QuizAttempt } from '@/types/lms';

interface CertificatesAndQuizzesGridProps {
  completedCourses: Course[];
  quizAttempts: QuizAttempt[];
  demoTargetCourseId: string;
  onUnlockSampleCertificate: (courseId: string) => void;
}

export function CertificatesAndQuizzesGrid({
  completedCourses,
  quizAttempts,
  demoTargetCourseId,
  onUnlockSampleCertificate,
}: CertificatesAndQuizzesGridProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <section className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-slate-900">Certificates</h2>
          <span className="text-xs font-mono tabular-nums text-slate-500">
            {completedCourses.length} unlocked
          </span>
        </div>

        {completedCourses.length === 0 ? (
          <div className="py-6 text-center space-y-3 border border-dashed border-slate-200 rounded-lg px-4">
            <p className="text-xs text-slate-600">
              Finish all lessons and the quiz in any course to unlock your certificate.
            </p>
            <button
              type="button"
              onClick={() => onUnlockSampleCertificate(demoTargetCourseId)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <Award className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
              <span>Preview Sample Certificate</span>
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {completedCourses.map((c) => (
              <div key={c.id} className="py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 min-w-0">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 truncate">{c.title}</div>
                    <div className="text-xs text-slate-500">{c.instructor.name}</div>
                  </div>
                </div>
                <Link
                  to={`/certificate/${c.id}`}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                >
                  Print Certificate
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-slate-900">Recent Quiz Attempts</h2>
          <span className="text-xs font-mono tabular-nums text-slate-500">
            {quizAttempts.length} total
          </span>
        </div>

        {quizAttempts.length === 0 ? (
          <div className="py-6 text-center text-xs text-slate-500">
            No quiz attempts recorded yet.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {quizAttempts.slice(0, 5).map((attempt) => {
              const course = COURSES.find((c) => c.id === attempt.courseId);
              const quiz = course?.quizzes.find((q) => q.id === attempt.quizId);
              return (
                <div key={attempt.id} className="py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {attempt.passed ? (
                      <Trophy className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
                    ) : (
                      <ClipboardCheck className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                    )}
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-900 truncate">
                        {quiz?.title ?? 'Assessment'}
                      </div>
                      <div className="text-xs text-slate-500 truncate">
                        {course?.title} ·{' '}
                        <span className="font-mono tabular-nums">
                          {attempt.correctCount}/{attempt.totalCount} correct
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`font-mono tabular-nums text-xs font-bold ${
                        attempt.passed ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {attempt.scorePercent}%
                    </span>
                    <Link
                      to={`/quiz/${attempt.courseId}/${attempt.quizId}`}
                      className="text-xs font-medium text-sky-700 hover:underline whitespace-nowrap rounded focus-visible:outline-2 focus-visible:outline-sky-600"
                    >
                      Retake
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
