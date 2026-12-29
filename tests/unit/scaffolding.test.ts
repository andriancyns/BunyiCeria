import { describe, expect, it } from 'vitest';
import type { RoundQuestion } from '../../src/core/roundGenerator.ts';
import { applyCardTap } from '../../src/core/scaffolding.ts';

function makeQuestion(optionIds: string[], targetId: string): RoundQuestion {
  return {
    index: 0,
    targetId,
    optionIds,
    wrongAttempts: 0,
    wrongCardIds: [],
    dimmedCardIds: [],
    resolved: false,
  };
}

describe('scaffolding', () => {
  it('handles 1st wrong tap without dimming', () => {
    const q = makeQuestion(['a', 'b'], 'a');
    const res = applyCardTap(q, 'b');
    expect(res.outcome).toBe('wrong_first');
    expect(res.nextQuestion.wrongAttempts).toBe(1);
    expect(res.nextQuestion.wrongCardIds).toEqual(['b']);
    expect(res.nextQuestion.dimmedCardIds).toEqual([]);
  });

  it('dims wrong card on 2nd wrong tap in 2-choice question', () => {
    const q = makeQuestion(['a', 'b'], 'a');
    const first = applyCardTap(q, 'b').nextQuestion;
    const second = applyCardTap(first, 'b');
    expect(second.outcome).toBe('wrong_dim');
    expect(second.nextQuestion.wrongAttempts).toBe(2);
    expect(second.nextQuestion.dimmedCardIds).toEqual(['b']);
  });

  it('dims BOTH previously wrong cards on 2nd wrong tap on a different card in 3-choice question', () => {
    const q = makeQuestion(['a', 'b', 'c'], 'a');
    const first = applyCardTap(q, 'b').nextQuestion;
    const second = applyCardTap(first, 'c');
    expect(second.outcome).toBe('wrong_dim');
    expect(second.nextQuestion.wrongAttempts).toBe(2);
    expect(second.nextQuestion.wrongCardIds).toEqual(['b', 'c']);
    expect(second.nextQuestion.dimmedCardIds).toEqual(['b', 'c']);
  });

  it('keeps untouched wrong card active when 2nd wrong tap hits same card in 3-choice question', () => {
    const q = makeQuestion(['a', 'b', 'c'], 'a');
    const first = applyCardTap(q, 'b').nextQuestion;
    const second = applyCardTap(first, 'b');
    expect(second.outcome).toBe('wrong_dim');
    expect(second.nextQuestion.dimmedCardIds).toEqual(['b']);
    expect(second.nextQuestion.dimmedCardIds).not.toContain('c');
  });

  it('ignores taps on dimmed cards without changing state', () => {
    const q = makeQuestion(['a', 'b'], 'a');
    const first = applyCardTap(q, 'b').nextQuestion;
    const dimmed = applyCardTap(first, 'b').nextQuestion;
    const ignored = applyCardTap(dimmed, 'b');
    expect(ignored.outcome).toBe('ignored');
    expect(ignored.nextQuestion).toBe(dimmed);
  });

  it('resolves question on correct card tap and ignores subsequent taps', () => {
    const q = makeQuestion(['a', 'b'], 'a');
    const win = applyCardTap(q, 'a');
    expect(win.outcome).toBe('correct');
    expect(win.nextQuestion.resolved).toBe(true);

    const extra = applyCardTap(win.nextQuestion, 'b');
    expect(extra.outcome).toBe('ignored');
  });
});
