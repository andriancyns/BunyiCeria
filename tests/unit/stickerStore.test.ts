import { describe, expect, it } from 'vitest';
import type { StorageLike } from '../../src/services/prefsStore.ts';
import { createStickerStore } from '../../src/services/stickerStore.ts';

function makeMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => {
      map.set(k, v);
    },
  };
}

describe('stickerStore', () => {
  it('unlocks unique stickers until all are collected', () => {
    const store = createStickerStore(makeMemoryStorage());
    const items = ['cat', 'dog', 'car'];
    expect(store.loadUnlocked()).toEqual([]);

    const r1 = store.unlockNext(items, () => 0);
    expect(r1.newlyUnlockedId).toBe('cat');
    expect(r1.unlockedIds).toEqual(['cat']);

    const r2 = store.unlockNext(items, () => 0);
    expect(r2.newlyUnlockedId).toBe('dog');
    expect(r2.unlockedIds).toEqual(['cat', 'dog']);

    const r3 = store.unlockNext(items, () => 0);
    expect(r3.newlyUnlockedId).toBe('car');
    expect(r3.unlockedIds).toEqual(['cat', 'dog', 'car']);

    const r4 = store.unlockNext(items, () => 0);
    expect(r4.newlyUnlockedId).toBeNull();
    expect(r4.unlockedIds).toHaveLength(3);
  });

  it('survives storage exceptions via in-memory fallback', () => {
    const badStorage: StorageLike = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('quota');
      },
    };
    const store = createStickerStore(badStorage);
    const r = store.unlockNext(['cat', 'dog'], () => 0);
    expect(r.newlyUnlockedId).toBe('cat');
    expect(store.loadUnlocked()).toEqual(['cat']);
  });
});
