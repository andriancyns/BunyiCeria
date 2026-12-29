import type { RoundQuestion } from './roundGenerator.ts';

export type TapOutcome = 'correct' | 'wrong_first' | 'wrong_dim' | 'ignored';

export function applyCardTap(
  question: RoundQuestion,
  cardId: string,
): { nextQuestion: RoundQuestion; outcome: TapOutcome } {
  if (question.resolved) {
    return { nextQuestion: question, outcome: 'ignored' };
  }

  if (!question.optionIds.includes(cardId)) {
    return { nextQuestion: question, outcome: 'ignored' };
  }

  if (question.dimmedCardIds.includes(cardId)) {
    return { nextQuestion: question, outcome: 'ignored' };
  }

  if (cardId === question.targetId) {
    return {
      nextQuestion: {
        ...question,
        resolved: true,
      },
      outcome: 'correct',
    };
  }

  const nextWrongAttempts = question.wrongAttempts + 1;
  const nextWrongCardIds = question.wrongCardIds.includes(cardId)
    ? question.wrongCardIds
    : [...question.wrongCardIds, cardId];

  if (nextWrongAttempts < 2) {
    return {
      nextQuestion: {
        ...question,
        wrongAttempts: nextWrongAttempts,
        wrongCardIds: nextWrongCardIds,
      },
      outcome: 'wrong_first',
    };
  }

  return {
    nextQuestion: {
      ...question,
      wrongAttempts: nextWrongAttempts,
      wrongCardIds: nextWrongCardIds,
      dimmedCardIds: [...nextWrongCardIds],
    },
    outcome: 'wrong_dim',
  };
}
