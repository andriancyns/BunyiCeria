import { GAME_CONFIG } from '../config/constants.ts';
import { DEFAULT_PREFS, PrefsSchema, type Prefs } from '../core/prefsSchema.ts';

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export interface PrefsStore {
  loadPrefs(): Prefs;
  savePrefs(partial: Partial<Omit<Prefs, 'prefsVersion'>>): Prefs;
  resetPrefs(): Prefs;
}

export function createPrefsStore(storage?: StorageLike | null): PrefsStore {
  let memoryPrefs: Prefs = { ...DEFAULT_PREFS };

  const resolveStorage = (): StorageLike | null => {
    if (storage !== undefined) return storage;
    try {
      return typeof window !== 'undefined' ? window.localStorage : null;
    } catch {
      return null;
    }
  };

  const loadPrefs = (): Prefs => {
    const store = resolveStorage();
    if (!store) {
      return { ...memoryPrefs };
    }

    try {
      const raw = store.getItem(GAME_CONFIG.PREFS_STORAGE_KEY);
      if (!raw) {
        memoryPrefs = { ...DEFAULT_PREFS };
        return { ...memoryPrefs };
      }
      const parsedJson: unknown = JSON.parse(raw);
      const parsed = PrefsSchema.safeParse(parsedJson);
      if (!parsed.success) {
        memoryPrefs = { ...DEFAULT_PREFS };
        return { ...memoryPrefs };
      }
      memoryPrefs = parsed.data;
      return { ...memoryPrefs };
    } catch {
      return { ...memoryPrefs };
    }
  };

  const savePrefs = (partial: Partial<Omit<Prefs, 'prefsVersion'>>): Prefs => {
    const candidate: Prefs = {
      ...memoryPrefs,
      ...partial,
      prefsVersion: GAME_CONFIG.PREFS_VERSION,
    };
    const parsed = PrefsSchema.safeParse(candidate);
    const nextPrefs = parsed.success ? parsed.data : { ...memoryPrefs };
    memoryPrefs = nextPrefs;

    const store = resolveStorage();
    if (store) {
      try {
        store.setItem(GAME_CONFIG.PREFS_STORAGE_KEY, JSON.stringify(nextPrefs));
      } catch {
        // Fallback transparently to in-memory prefs (private mode / quota exceeded)
      }
    }

    return { ...nextPrefs };
  };

  const resetPrefs = (): Prefs => savePrefs({ ...DEFAULT_PREFS });

  return { loadPrefs, savePrefs, resetPrefs };
}

export const prefsStore = createPrefsStore();
