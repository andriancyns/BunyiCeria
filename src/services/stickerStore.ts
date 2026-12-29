import { z } from 'zod';
import type { StorageLike } from './prefsStore.ts';

const STICKER_STORAGE_KEY = 'bunyiceria.stickers';

const StickerStateSchema = z.object({
  version: z.literal(1),
  unlockedIds: z.array(z.string().min(1)),
});

export interface StickerStore {
  loadUnlocked(): string[];
  unlockNext(allItemIds: readonly string[], rng?: () => number): {
    unlockedIds: string[];
    newlyUnlockedId: string | null;
  };
  reset(): string[];
}

export function createStickerStore(storage?: StorageLike | null): StickerStore {
  let memoryIds: string[] = [];

  const resolveStorage = (): StorageLike | null => {
    if (storage !== undefined) return storage;
    try {
      return typeof window !== 'undefined' ? window.localStorage : null;
    } catch {
      return null;
    }
  };

  const persist = (ids: string[]) => {
    memoryIds = [...ids];
    const store = resolveStorage();
    if (!store) return;
    try {
      store.setItem(
        STICKER_STORAGE_KEY,
        JSON.stringify({ version: 1, unlockedIds: memoryIds }),
      );
    } catch {
      // Fallback transparently to in-memory list
    }
  };

  const loadUnlocked = (): string[] => {
    const store = resolveStorage();
    if (!store) return [...memoryIds];
    try {
      const raw = store.getItem(STICKER_STORAGE_KEY);
      if (!raw) {
        memoryIds = [];
        return [];
      }
      const parsed = StickerStateSchema.safeParse(JSON.parse(raw));
      if (!parsed.success) {
        memoryIds = [];
        return [];
      }
      const unique = Array.from(new Set(parsed.data.unlockedIds));
      memoryIds = unique;
      return [...unique];
    } catch {
      return [...memoryIds];
    }
  };

  const unlockNext = (
    allItemIds: readonly string[],
    rng: () => number = Math.random,
  ) => {
    const current = loadUnlocked();
    const currentSet = new Set(current);
    const locked = allItemIds.filter((id) => !currentSet.has(id));
    if (locked.length === 0) {
      return { unlockedIds: current, newlyUnlockedId: null };
    }
    const idx = Math.floor(rng() * locked.length);
    const chosen = locked[Math.min(idx, locked.length - 1)]!;
    const next = [...current, chosen];
    persist(next);
    return { unlockedIds: next, newlyUnlockedId: chosen };
  };

  const reset = (): string[] => {
    persist([]);
    return [];
  };

  return { loadUnlocked, unlockNext, reset };
}

export const stickerStore = createStickerStore();
