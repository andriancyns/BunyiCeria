import { GAME_CONFIG } from '../config/constants.ts';
import type { Catalog } from './catalogSchema.ts';

export interface SequenceQuestion {
  index: number;
  sequenceIds: [string, string];
  optionIds: string[];
}

function shuffle<T>(items: readonly T[], rng: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = out[i]!;
    out[i] = out[j]!;
    out[j] = tmp;
  }
  return out;
}

export function createSequenceRound(
  catalog: Catalog,
  length: number = GAME_CONFIG.SEQUENCE_ROUND_LENGTH,
  rng: () => number = Math.random,
): SequenceQuestion[] {
  const pool = catalog.items.map((item) => item.id);
  if (pool.length < 3) {
    throw new Error('Sequence mode requires at least 3 catalog items');
  }

  const questions: SequenceQuestion[] = [];
  const usedFirst = new Set<string>();

  for (let index = 0; index < length; index += 1) {
    const availableFirst = pool.filter((id) => !usedFirst.has(id));
    const firstCandidates = availableFirst.length > 0 ? availableFirst : pool;
    const shuffledFirst = shuffle(firstCandidates, rng);
    const firstId = shuffledFirst[0]!;
    usedFirst.add(firstId);

    const remaining = shuffle(
      pool.filter((id) => id !== firstId),
      rng,
    );
    const secondId = remaining[0]!;
    const distractorId = remaining[1]!;

    questions.push({
      index,
      sequenceIds: [firstId, secondId],
      optionIds: shuffle([firstId, secondId, distractorId], rng),
    });
  }

  return questions;
}
