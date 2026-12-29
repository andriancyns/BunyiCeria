import { GAME_CONFIG } from '../config/constants.ts';
import type { Catalog, CatalogItem, ChoiceMode } from './catalogSchema.ts';

export type CategorySelection = 'mix' | string;

export interface RoundQuestion {
  index: number;
  targetId: string;
  optionIds: string[];
  wrongAttempts: number;
  wrongCardIds: string[];
  dimmedCardIds: string[];
  resolved: boolean;
}

export interface RoundState {
  categoryId: CategorySelection;
  questions: RoundQuestion[];
  currentIndex: number;
}

export function shuffle<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const current = result[i]!;
    result[i] = result[j]!;
    result[j] = current;
  }
  return result;
}

export function getChoiceCount(questionIndex: number, choiceMode: ChoiceMode): 2 | 3 {
  if (choiceMode === '2') return 2;
  if (choiceMode === '3') return 3;
  return questionIndex <= GAME_CONFIG.AUTO_CHOICE_TWO_UNTIL_INDEX ? 2 : 3;
}

function pickRoundTargets(
  catalog: Catalog,
  categoryId: CategorySelection,
  lastRoundItemIds: readonly string[],
  rng: () => number,
): CatalogItem[] {
  const targetCount = Math.min(GAME_CONFIG.ROUND_LENGTH, catalog.items.length);

  if (categoryId !== 'mix') {
    const categoryItems = catalog.items.filter((item) => item.categoryId === categoryId);
    if (categoryItems.length === 0) {
      throw new Error(`No items found for category "${categoryId}"`);
    }
    const shuffledCategory = shuffle(categoryItems, rng);
    if (shuffledCategory.length >= targetCount) {
      return shuffledCategory.slice(0, targetCount);
    }
    const selectedIds = new Set(shuffledCategory.map((item) => item.id));
    const fallback = shuffle(
      catalog.items.filter((item) => !selectedIds.has(item.id)),
      rng,
    );
    return [...shuffledCategory, ...fallback].slice(0, targetCount);
  }

  const recentSet = new Set(lastRoundItemIds);
  const freshPool = catalog.items.filter((item) => !recentSet.has(item.id));
  const shuffledFresh = shuffle(freshPool, rng);

  if (shuffledFresh.length >= targetCount) {
    return shuffledFresh.slice(0, targetCount);
  }

  const freshIds = new Set(shuffledFresh.map((item) => item.id));
  const remainder = shuffle(
    catalog.items.filter((item) => !freshIds.has(item.id)),
    rng,
  );
  return [...shuffledFresh, ...remainder].slice(0, targetCount);
}

function pickDistractors(
  catalog: Catalog,
  target: CatalogItem,
  needed: number,
  rng: () => number,
): CatalogItem[] {
  const confusableSet = new Set(target.confusableWith);
  const selected: CatalogItem[] = [];
  const selectedIds = new Set<string>([target.id]);

  const appendFrom = (candidates: CatalogItem[]) => {
    for (const candidate of shuffle(candidates, rng)) {
      if (selected.length >= needed) break;
      if (selectedIds.has(candidate.id)) continue;
      selected.push(candidate);
      selectedIds.add(candidate.id);
    }
  };

  // Tier 1: same category, not confusable
  appendFrom(
    catalog.items.filter(
      (item) =>
        item.id !== target.id &&
        item.categoryId === target.categoryId &&
        !confusableSet.has(item.id),
    ),
  );

  // Tier 2: fallback across other categories, not confusable
  if (selected.length < needed) {
    appendFrom(
      catalog.items.filter(
        (item) =>
          item.id !== target.id &&
          item.categoryId !== target.categoryId &&
          !confusableSet.has(item.id),
      ),
    );
  }

  // Tier 3: last-resort safety (allow confusable items rather than looping or failing)
  if (selected.length < needed) {
    appendFrom(catalog.items.filter((item) => item.id !== target.id));
  }

  return selected;
}

export function createRound(
  catalog: Catalog,
  categoryId: CategorySelection,
  lastRoundItemIds: readonly string[],
  choiceMode: ChoiceMode,
  rng: () => number = Math.random,
): RoundState {
  const targets = pickRoundTargets(catalog, categoryId, lastRoundItemIds, rng);

  const questions: RoundQuestion[] = targets.map((target, index) => {
    const choiceCount = getChoiceCount(index, choiceMode);
    const distractors = pickDistractors(catalog, target, choiceCount - 1, rng);
    const optionIds = shuffle(
      [target.id, ...distractors.map((d) => d.id)],
      rng,
    );

    return {
      index,
      targetId: target.id,
      optionIds,
      wrongAttempts: 0,
      wrongCardIds: [],
      dimmedCardIds: [],
      resolved: false,
    };
  });

  return {
    categoryId,
    questions,
    currentIndex: 0,
  };
}
