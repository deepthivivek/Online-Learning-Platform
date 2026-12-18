'use client';

import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  GripVertical,
  XCircle,
} from 'lucide-react';
import { QuizQuestion, QuizQuestionResult } from '@/types/lms';

interface QuizQuestionCardProps {
  question: QuizQuestion;
  currentIdx: number;
  totalQuestions: number;
  selectedSingle?: string;
  selectedMulti: string[];
  orderedIds: string[];
  feedback?: QuizQuestionResult;
  onSelectSingle: (optionId: string) => void;
  onToggleMulti: (optionId: string) => void;
  onMoveOrderItem: (fromIdx: number, toIdx: number, itemLabel?: string) => void;
  onPrev: () => void;
  onNext: () => void;
  onCheckAnswer: () => void;
  onSubmitQuiz: () => void;
}

export function QuizQuestionCard({
  question,
  currentIdx,
  totalQuestions,
  selectedSingle,
  selectedMulti,
  orderedIds,
  feedback,
  onSelectSingle,
  onToggleMulti,
  onMoveOrderItem,
  onPrev,
  onNext,
  onCheckAnswer,
  onSubmitQuiz,
}: QuizQuestionCardProps) {
  const [draggedItemId, setDraggedItemId] = useState<string | null>(null);
  const [dropTargetIndex, setDropTargetIndex] = useState<number | null>(null);

  const locked = Boolean(feedback);
  const hasSelection =
    question.type === 'multiple-choice'
      ? Boolean(selectedSingle)
      : question.type === 'multi-select'
        ? selectedMulti.length > 0
        : orderedIds.length > 0;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
      <div className="space-y-1.5">
        <div className="text-xs font-medium text-sky-700">
          {question.type === 'multiple-choice'
            ? 'Choose one answer'
            : question.type === 'multi-select'
              ? 'Select all answers that apply'
              : 'Put these steps in the right order'}
        </div>
        <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
          {question.prompt}
        </h2>
      </div>

      {question.type === 'multiple-choice' && (
        <div className="space-y-2.5" role="radiogroup" aria-label={question.prompt}>
          {question.options.map((opt) => {
            const selected = selectedSingle === opt.id;
            const isCorrectOpt = opt.id === question.correctOptionId;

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
                onClick={() => onSelectSingle(opt.id)}
                role="radio"
                aria-checked={selected}
                className={`w-full text-left p-4 rounded-xl border flex items-center gap-3 transition-colors focus-visible:outline-2 focus-visible:outline-sky-600 ${borderClass} ${
                  locked ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                    selected ? 'border-sky-600 bg-sky-600' : 'border-slate-300 bg-white'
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

      {question.type === 'multi-select' && (
        <div className="space-y-2.5" role="group" aria-label={question.prompt}>
          {question.options.map((opt) => {
            const selected = selectedMulti.includes(opt.id);
            const isCorrectOpt = question.correctOptionIds.includes(opt.id);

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
                onClick={() => onToggleMulti(opt.id)}
                role="checkbox"
                aria-checked={selected}
                className={`w-full text-left p-4 rounded-xl border flex items-center gap-3 transition-colors focus-visible:outline-2 focus-visible:outline-sky-600 ${borderClass} ${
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

      {question.type === 'drag-to-order' && (
        <div className="space-y-2">
          {orderedIds.map((itemId, idx, arr) => {
            const itemObj = question.items.find((i) => i.id === itemId);
            if (!itemObj) return null;
            const isCorrectSlot = locked && question.correctOrder[idx] === itemId;
            const showDropLine =
              dropTargetIndex === idx && draggedItemId && draggedItemId !== itemId;

            return (
              <div key={itemId} className="space-y-1">
                {showDropLine && <div className="h-1 rounded-full bg-sky-500 transition-all" />}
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
                      const draggedObj = question.items.find((i) => i.id === draggedItemId);
                      onMoveOrderItem(fromIdx, idx, draggedObj?.text);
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
                    <span className="font-mono tabular-nums text-xs font-semibold text-slate-500 w-5 shrink-0">
                      {idx + 1}.
                    </span>
                    <span className="text-sm text-slate-800">{itemObj.text}</span>
                  </div>

                  {!locked && (
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => onMoveOrderItem(idx, idx - 1, itemObj.text)}
                        aria-label={`Move "${itemObj.text}" up`}
                        title="Move up"
                        className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === arr.length - 1}
                        onClick={() => onMoveOrderItem(idx, idx + 1, itemObj.text)}
                        aria-label={`Move "${itemObj.text}" down`}
                        title="Move down"
                        className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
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

      {feedback && (
        <div
          role="status"
          className={`p-4 rounded-xl border space-y-1.5 ${
            feedback.isCorrect
              ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
              : 'bg-rose-50 border-rose-200 text-rose-950'
          }`}
        >
          <div className="flex items-center gap-2 text-sm font-semibold">
            {feedback.isCorrect ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                <span>Correct Answer</span>
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4 text-rose-700" aria-hidden="true" />
                <span>Incorrect Answer</span>
              </>
            )}
          </div>
          <p className="text-xs leading-relaxed opacity-90">{feedback.explanation}</p>
          {!feedback.isCorrect && (
            <p className="text-xs font-medium pt-1">
              Correct answer: {feedback.correctAnswerSummary}
            </p>
          )}
        </div>
      )}

      <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={onPrev}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Previous</span>
          </button>

          {!feedback && (
            <button
              type="button"
              disabled={!hasSelection}
              onClick={onCheckAnswer}
              className="px-4 py-2 rounded-lg border border-sky-600 text-sky-700 text-xs font-semibold hover:bg-sky-50 disabled:opacity-40 disabled:border-slate-300 disabled:text-slate-400 disabled:hover:bg-transparent disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              Check Answer
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          {currentIdx < totalQuestions - 1 ? (
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <span>Next Question</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onSubmitQuiz}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <span>Submit Quiz</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
