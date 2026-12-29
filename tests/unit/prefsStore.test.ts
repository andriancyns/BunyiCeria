import { describe, expect, it } from 'vitest';
import { DEFAULT_PREFS } from '../../src/core/prefsSchema.ts';
import { createPrefsStore, type StorageLike } from '../../src/services/prefsStore.ts';

function makeMemoryStorage(): StorageLike {
  const data = new Map<string, string>();
  return {
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => {
      data.set(k, v);
    },
  };
}

describe('prefsStore', () => {
  it('returns default prefs and persists valid updates', () => {
    const store = createPrefsStore(makeMemoryStorage());
    expect(store.loadPrefs()).toEqual(DEFAULT_PREFS);

    const saved = store.savePrefs({ language: 'en', choiceMode: '3', voEnabled: false });
    expect(saved.language).toBe('en');
    expect(saved.choiceMode).toBe('3');
    expect(saved.voEnabled).toBe(false);
    expect(store.loadPrefs()).toEqual(saved);
  });

  it('falls back to defaults when storage throws errors', () => {
    const throwingStorage: StorageLike = {
      getItem: () => {
        throw new Error('Quota / Private mode');
      },
      setItem: () => {
        throw new Error('Quota exceeded');
      },
    };
    const store = createPrefsStore(throwingStorage);
    expect(store.loadPrefs()).toEqual(DEFAULT_PREFS);

    const updated = store.savePrefs({ language: 'en' });
    expect(updated.language).toBe('en');
    // Still available in memory for active session
    expect(store.loadPrefs().language).toBe('en');
  });

  it('falls back to defaults when stored JSON is corrupt or unknown version', () => {
    const storage = makeMemoryStorage();
    storage.setItem('bunyiceria.prefs', '{bad-json');
    expect(createPrefsStore(storage).loadPrefs()).toEqual(DEFAULT_PREFS);

    storage.setItem(
      'bunyiceria.prefs',
      JSON.stringify({ prefsVersion: 999, language: 'en' }),
    );
    expect(createPrefsStore(storage).loadPrefs()).toEqual(DEFAULT_PREFS);
  });

  it('migrates legacy v1 prefs missing auto-replay fields using safe defaults', () => {
    const storage = makeMemoryStorage();
    storage.setItem(
      'bunyiceria.prefs',
      JSON.stringify({
        prefsVersion: 1,
        language: 'en',
        feedbackSfxEnabled: true,
        voEnabled: false,
        choiceMode: '2',
      }),
    );
    const loaded = createPrefsStore(storage).loadPrefs();
    expect(loaded).toEqual({
      prefsVersion: 1,
      language: 'en',
      feedbackSfxEnabled: true,
      voEnabled: false,
      choiceMode: '2',
      autoReplayEnabled: true,
      autoReplayDelayMs: 9000,
    });
  });

  it('persists auto-replay toggle and delay options', () => {
    const store = createPrefsStore(makeMemoryStorage());
    const saved = store.savePrefs({ autoReplayEnabled: false, autoReplayDelayMs: 12000 });
    expect(saved.autoReplayEnabled).toBe(false);
    expect(saved.autoReplayDelayMs).toBe(12000);
    expect(store.loadPrefs().autoReplayDelayMs).toBe(12000);
  });
});
