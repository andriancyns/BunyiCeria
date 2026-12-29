import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import type { Catalog } from '../../src/core/catalogSchema.ts';
import { createSequenceRound } from '../../src/core/sequenceGenerator.ts';

function loadRealCatalog(): Catalog {
  const raw = fs.readFileSync(path.join(process.cwd(), 'public/catalog.json'), 'utf-8');
  return JSON.parse(raw) as Catalog;
}

describe('sequenceGenerator', () => {
  it('generates distinct 2-sound sequences with 3 unique option cards', () => {
    const catalog = loadRealCatalog();
    let seed = 7;
    const rng = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 0x100000000;
    };

    const round = createSequenceRound(catalog, 3, rng);
    expect(round).toHaveLength(3);

    for (const q of round) {
      const [first, second] = q.sequenceIds;
      expect(first).not.toBe(second);
      expect(q.optionIds).toHaveLength(3);
      expect(new Set(q.optionIds).size).toBe(3);
      expect(q.optionIds).toContain(first);
      expect(q.optionIds).toContain(second);
    }
  });
});
