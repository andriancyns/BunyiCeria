import { describe, expect, it } from 'vitest';
import catalogJson from '../../public/catalog.json' with { type: 'json' };
import { CatalogSchema } from '../../src/core/catalogSchema.ts';
import { createRound, getChoiceCount } from '../../src/core/roundGenerator.ts';

const catalog = CatalogSchema.parse(catalogJson);

function makeSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

describe('roundGenerator', () => {
  it('generates exactly 5 unique questions for each category and mix', () => {
    for (const catId of ['animals', 'vehicles', 'home_nature', 'mix'] as const) {
      const round = createRound(catalog, catId, [], 'auto', makeSeededRng(42));
      expect(round.questions).toHaveLength(5);
      const targetIds = round.questions.map((q) => q.targetId);
      expect(new Set(targetIds).size).toBe(5);
      if (catId !== 'mix') {
        for (const id of targetIds) {
          const item = catalog.items.find((i) => i.id === id);
          expect(item?.categoryId).toBe(catId);
        }
      }
    }
  });

  it('produces 2 choices for indices 0-1 and 3 choices for indices 2-4 in auto mode', () => {
    expect([0, 1, 2, 3, 4].map((i) => getChoiceCount(i, 'auto'))).toEqual([2, 2, 3, 3, 3]);
    const round = createRound(catalog, 'mix', [], 'auto', makeSeededRng(7));
    expect(round.questions.map((q) => q.optionIds.length)).toEqual([2, 2, 3, 3, 3]);
  });

  it('locks choice count to 2 or 3 when requested', () => {
    const round2 = createRound(catalog, 'mix', [], '2', makeSeededRng(11));
    expect(round2.questions.every((q) => q.optionIds.length === 2)).toBe(true);

    const round3 = createRound(catalog, 'mix', [], '3', makeSeededRng(13));
    expect(round3.questions.every((q) => q.optionIds.length === 3)).toBe(true);
  });

  it('never duplicates options and always includes target', () => {
    for (let seed = 1; seed <= 20; seed += 1) {
      const round = createRound(catalog, 'mix', [], 'auto', makeSeededRng(seed));
      for (const q of round.questions) {
        expect(q.optionIds).toContain(q.targetId);
        expect(new Set(q.optionIds).size).toBe(q.optionIds.length);
      }
    }
  });

  it('respects confusableWith and falls back to other categories safely', () => {
    const strictCatalog = {
      ...catalog,
      items: catalog.items.map((item) => {
        if (item.categoryId === 'animals') {
          const others = catalog.items
            .filter((o) => o.categoryId === 'animals' && o.id !== item.id)
            .map((o) => o.id);
          return { ...item, confusableWith: others };
        }
        return item;
      }),
    };

    const round = createRound(strictCatalog, 'animals', [], '3', makeSeededRng(99));
    for (const q of round.questions) {
      const target = strictCatalog.items.find((i) => i.id === q.targetId)!;
      const distractors = q.optionIds.filter((id) => id !== target.id);
      expect(distractors).toHaveLength(2);
      for (const d of distractors) {
        expect(target.confusableWith).not.toContain(d);
      }
    }
  });

  it('avoids repeating previous round items in mix mode when possible', () => {
    const rng = makeSeededRng(123);
    const round1 = createRound(catalog, 'mix', [], 'auto', rng);
    const prevIds = round1.questions.map((q) => q.targetId);
    const round2 = createRound(catalog, 'mix', prevIds, 'auto', rng);
    const overlap = round2.questions.filter((q) => prevIds.includes(q.targetId));
    expect(overlap).toHaveLength(0);
  });
});
