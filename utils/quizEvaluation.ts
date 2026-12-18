import { Quiz, QuizQuestion, QuizQuestionResult } from '@/types/lms';

export function buildInitialOrders(quiz: Quiz): Record<string, string[]> {
  const map: Record<string, string[]> = {};
  for (const q of quiz.questions) {
    if (q.type === 'drag-to-order') {
      map[q.id] = q.items.map((item) => item.id);
    }
  }
  return map;
}

export function evaluateQuestion(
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
    const validOptionIds = new Set(question.options.map((o) => o.id));
    const selectedIds = Array.from(
      new Set((multiChoices[question.id] ?? []).filter((id) => validOptionIds.has(id)))
    );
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

  const validItemIds = new Set(question.items.map((i) => i.id));
  const rawOrder = orderChoices[question.id];
  const sanitizedOrder = Array.isArray(rawOrder)
    ? Array.from(new Set(rawOrder.filter((id) => validItemIds.has(id))))
    : [];
  const currentOrder =
    sanitizedOrder.length === question.items.length
      ? sanitizedOrder
      : question.items.map((i) => i.id);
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
