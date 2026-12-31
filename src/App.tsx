import React, { Suspense, lazy, useCallback, useEffect, useReducer, useRef, useState } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { GAME_CONFIG } from './config/constants.ts';
import {
  CatalogSchema,
  pickItemSfx,
  pickRandomClip,
  validateCatalogIntegrity,
  type AudioClip,
  type Catalog,
} from './core/catalogSchema.ts';
import {
  gameReducer,
  getCurrentQuestion,
  INITIAL_GAME_STATE,
} from './core/gameMachine.ts';
import type { Prefs } from './core/prefsSchema.ts';
import type { CategorySelection } from './core/roundGenerator.ts';
import { audioController } from './services/audioController.ts';
import { prefsStore } from './services/prefsStore.ts';
import { stickerStore } from './services/stickerStore.ts';
import { ErrorFallback } from './components/ErrorFallback.tsx';
import { HomeScreen } from './components/HomeScreen.tsx';
import { LoadingScreen } from './components/LoadingScreen.tsx';
const ParentSettingsModal = lazy(() =>
  import('./components/ParentSettingsModal.tsx').then((m) => ({ default: m.ParentSettingsModal })),
);
import { PlayingScreen } from './components/PlayingScreen.tsx';
const RoundCompleteScreen = lazy(() =>
  import('./components/RoundCompleteScreen.tsx').then((m) => ({ default: m.RoundCompleteScreen })),
);
const SequenceModeScreen = lazy(() =>
  import('./components/SequenceModeScreen.tsx').then((m) => ({ default: m.SequenceModeScreen })),
);
const SoundboardScreen = lazy(() =>
  import('./components/SoundboardScreen.tsx').then((m) => ({ default: m.SoundboardScreen })),
);
const StickerBookScreen = lazy(() =>
  import('./components/StickerBookScreen.tsx').then((m) => ({ default: m.StickerBookScreen })),
);

export const App: React.FC = () => {
  const [state, dispatch] = useReducer(gameReducer, INITIAL_GAME_STATE);
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [prefs, setPrefs] = useState<Prefs>(() => prefsStore.loadPrefs());
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [subView, setSubView] = useState<'none' | 'soundboard' | 'sequence' | 'stickers'>('none');
  const [unlockedStickers, setUnlockedStickers] = useState<string[]>(() =>
    stickerStore.loadUnlocked(),
  );
  const [newStickerId, setNewStickerId] = useState<string | null>(null);
  const stickerAwardedForSeqRef = useRef<number | null>(null);

  const {
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW();

  const currentSeqIdRef = useRef(state.audioSeqId);
  currentSeqIdRef.current = state.audioSeqId;

  const autoReplayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const promptPlayedForQuestionRef = useRef<string | null>(null);
  const prefsRef = useRef(prefs);
  prefsRef.current = prefs;

  const clearAutoReplayTimer = useCallback(() => {
    if (autoReplayTimerRef.current !== null) {
      clearTimeout(autoReplayTimerRef.current);
      autoReplayTimerRef.current = null;
    }
  }, []);

  // Load & validate catalog.json
  useEffect(() => {
    let active = true;
    const loadCatalog = async () => {
      try {
        const res = await fetch('/catalog.json');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json: unknown = await res.json();
        const parsed = CatalogSchema.safeParse(json);
        if (!parsed.success) {
          throw new Error(parsed.error.issues[0]?.message ?? 'Invalid catalog schema');
        }
        const integrityErrors = validateCatalogIntegrity(parsed.data);
        if (integrityErrors.length > 0) {
          throw new Error(integrityErrors[0]);
        }
        if (!active) return;
        setCatalog(parsed.data);
        dispatch({ type: 'LOAD_SUCCESS' });
        void audioController.preloadCatalog(parsed.data);
      } catch (err) {
        if (!active) return;
        dispatch({
          type: 'LOAD_ERROR',
          message: err instanceof Error ? err.message : 'Failed to load catalog',
        });
      }
    };
    void loadCatalog();
    return () => {
      active = false;
    };
  }, [loadAttempt]);

  // Keep audioController synced with cancellation token
  useEffect(() => {
    audioController.setActiveSeqId(state.audioSeqId);
    return () => {
      clearAutoReplayTimer();
    };
  }, [state.audioSeqId, clearAutoReplayTimer]);

  // Visibility change safety (PRD §4 & §11.3)
  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        clearAutoReplayTimer();
        audioController.stopAll();
        dispatch({ type: 'APP_HIDDEN' });
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [clearAutoReplayTimer]);

  const currentQuestion = getCurrentQuestion(state);

  // Orchestrate audio & timers based on state machine
  useEffect(() => {
    if (!catalog) return;
    const seqId = state.audioSeqId;
    const activePrefs = prefsRef.current;

    clearAutoReplayTimer();

    if (state.screen === 'PlayingIntro' && currentQuestion) {
      const target = catalog.items.find((i) => i.id === currentQuestion.targetId);
      if (!target) {
        dispatch({ type: 'INTRO_AUDIO_FINISHED', seqId });
        return;
      }

      const questionKey = `${state.round?.currentIndex ?? 0}:${currentQuestion.targetId}`;
      const isFirstIntro = promptPlayedForQuestionRef.current !== questionKey;
      promptPlayedForQuestionRef.current = questionKey;

      const clips: AudioClip[] = [];
      if (isFirstIntro && activePrefs.voEnabled) {
        clips.push(catalog.systemAudio.promptGuess[activePrefs.language]);
      }
      clips.push(pickItemSfx(target));

      void (async () => {
        await audioController.playSequence(clips, seqId);
        if (currentSeqIdRef.current === seqId) {
          dispatch({ type: 'INTRO_AUDIO_FINISHED', seqId });
        }
      })();
      return;
    }

    if (state.screen === 'WaitingTap') {
      if (
        activePrefs.autoReplayEnabled &&
        state.autoReplayCount < GAME_CONFIG.MAX_AUTO_REPLAYS_PER_QUESTION
      ) {
        autoReplayTimerRef.current = setTimeout(() => {
          if (currentSeqIdRef.current === seqId) {
            dispatch({ type: 'AUTO_REPLAY_TRIGGERED', seqId });
          }
        }, activePrefs.autoReplayDelayMs);
      }
      return;
    }

    if (state.screen === 'WrongFeedback') {
      const clips: AudioClip[] = [];
      if (activePrefs.feedbackSfxEnabled) {
        clips.push(catalog.systemAudio.feedbackWrongSfx);
      }
      if (activePrefs.voEnabled) {
        clips.push(catalog.systemAudio.feedbackTryAgain[activePrefs.language]);
      }

      void (async () => {
        const minWait = new Promise<void>((resolve) =>
          setTimeout(resolve, GAME_CONFIG.WRONG_WIGGLE_MS),
        );
        await Promise.all([minWait, audioController.playSequence(clips, seqId)]);
        if (currentSeqIdRef.current === seqId) {
          dispatch({ type: 'WRONG_FEEDBACK_FINISHED', seqId });
        }
      })();
      return;
    }

    if (state.screen === 'CorrectCelebration' && currentQuestion) {
      const startedAt = performance.now();

      void (async () => {
        if (activePrefs.feedbackSfxEnabled) {
          await audioController.playClip(catalog.systemAudio.feedbackCorrectSfx, seqId);
        }
        let voDurationMs = 0;
        if (activePrefs.voEnabled && currentSeqIdRef.current === seqId) {
          const correctVo = pickRandomClip(
            catalog.systemAudio.feedbackCorrectVo[activePrefs.language],
          );
          const voRes = await audioController.playClip(correctVo, seqId);
          voDurationMs = voRes.durationMs;
        }
        const elapsed = performance.now() - startedAt;
        const desiredHold = Math.max(
          GAME_CONFIG.CORRECT_MIN_HOLD_MS,
          voDurationMs + GAME_CONFIG.CORRECT_VO_EXTRA_HOLD_MS,
        );
        const remaining = Math.max(0, desiredHold - elapsed);
        if (remaining > 0) {
          await new Promise<void>((resolve) => setTimeout(resolve, remaining));
        }
        if (currentSeqIdRef.current === seqId) {
          dispatch({ type: 'CORRECT_HOLD_COMPLETE', seqId });
        }
      })();
      return;
    }

    if (state.screen === 'RoundComplete') {
      promptPlayedForQuestionRef.current = null;
      if (stickerAwardedForSeqRef.current !== seqId) {
        stickerAwardedForSeqRef.current = seqId;
        const awarded = stickerStore.unlockNext(catalog.items.map((i) => i.id));
        setUnlockedStickers(awarded.unlockedIds);
        setNewStickerId(awarded.newlyUnlockedId);
      }
      const clips: AudioClip[] = [];
      if (activePrefs.feedbackSfxEnabled) {
        clips.push(catalog.systemAudio.roundCompleteSfx);
      }
      if (activePrefs.voEnabled) {
        clips.push(catalog.systemAudio.roundCompleteVo[activePrefs.language]);
      }
      if (clips.length > 0) {
        void audioController.playSequence(clips, seqId);
      }
    }
  }, [state.screen, state.audioSeqId, state.autoReplayCount, state.round?.currentIndex, catalog, currentQuestion, clearAutoReplayTimer]);

  const handleUpdatePrefs = (partial: Partial<Omit<Prefs, 'prefsVersion'>>) => {
    const next = prefsStore.savePrefs(partial);
    setPrefs(next);
  };

  const handleSelectCategory = (categoryId: CategorySelection) => {
    if (!catalog) return;
    audioController.unlock();
    promptPlayedForQuestionRef.current = null;
    dispatch({
      type: 'START_ROUND',
      catalog,
      categoryId,
      choiceMode: prefs.choiceMode,
    });
  };

  const handlePlayAgain = () => {
    if (!catalog) return;
    audioController.unlock();
    promptPlayedForQuestionRef.current = null;
    dispatch({
      type: 'PLAY_AGAIN',
      catalog,
      choiceMode: prefs.choiceMode,
    });
  };

  const handleResetStickers = () => {
    const resetIds = stickerStore.reset();
    setUnlockedStickers(resetIds);
    setNewStickerId(null);
  };

  const handleHome = () => {
    clearAutoReplayTimer();
    const nextSeqId = audioController.nextSeqId();
    promptPlayedForQuestionRef.current = null;
    dispatch({ type: 'HOME_PRESSED' });
    if (catalog && prefsRef.current.feedbackSfxEnabled) {
      void audioController.playClip(catalog.systemAudio.uiTapSfx, nextSeqId);
    }
  };

  const handleRetryLoad = () => {
    dispatch({ type: 'RETRY_LOAD' });
    setLoadAttempt((prev) => prev + 1);
  };

  if (state.screen === 'Loading') {
    return <LoadingScreen />;
  }

  if (state.screen === 'ErrorFallback' || !catalog) {
    return <ErrorFallback onRetry={handleRetryLoad} />;
  }

  if (
    state.screen === 'Home' ||
    state.screen === 'ParentGateHold' ||
    state.screen === 'ParentSettings'
  ) {
    if (subView === 'soundboard') {
      return (
        <Suspense fallback={<LoadingScreen />}>
        <SoundboardScreen
          catalog={catalog}
          language={prefs.language}
          onBackHome={() => setSubView('none')}
        />
        </Suspense>
      );
    }
    if (subView === 'sequence') {
      return (
        <Suspense fallback={<LoadingScreen />}>
        <SequenceModeScreen
          catalog={catalog}
          language={prefs.language}
          feedbackSfxEnabled={prefs.feedbackSfxEnabled}
          onBackHome={() => setSubView('none')}
        />
        </Suspense>
      );
    }
    if (subView === 'stickers') {
      return (
        <Suspense fallback={<LoadingScreen />}>
        <StickerBookScreen
          catalog={catalog}
          unlockedIds={unlockedStickers}
          language={prefs.language}
          onBackHome={() => setSubView('none')}
        />
        </Suspense>
      );
    }
    return (
      <>
        <HomeScreen
          categories={catalog.categories}
          language={prefs.language}
          updateAvailable={needRefresh}
          stickerCount={unlockedStickers.length}
          totalStickers={catalog.items.length}
          onApplyUpdate={() => void updateServiceWorker(true)}
          onSelectCategory={handleSelectCategory}
          onOpenSoundboard={() => {
            audioController.unlock();
            setSubView('soundboard');
          }}
          onOpenSequenceMode={() => {
            audioController.unlock();
            setSubView('sequence');
          }}
          onOpenStickerBook={() => {
            audioController.unlock();
            setSubView('stickers');
          }}
          onParentGateStart={() => dispatch({ type: 'PARENT_GATE_START' })}
          onParentGateCancel={() => dispatch({ type: 'PARENT_GATE_CANCEL' })}
          onParentGateComplete={() => dispatch({ type: 'PARENT_GATE_COMPLETE' })}
          onUserUnlock={() => audioController.unlock()}
        />
        {state.screen === 'ParentSettings' && (
          <Suspense fallback={<LoadingScreen />}>
          <ParentSettingsModal
            prefs={prefs}
            stickerCount={unlockedStickers.length}
            totalStickers={catalog.items.length}
            onUpdatePrefs={handleUpdatePrefs}
            onResetStickers={handleResetStickers}
            onClose={() => dispatch({ type: 'PARENT_SETTINGS_CLOSE' })}
          />
          </Suspense>
        )}
      </>
    );
  }

  if (state.screen === 'RoundComplete') {
    const newStickerItem = newStickerId
      ? catalog.items.find((i) => i.id === newStickerId) ?? null
      : null;
    return (
      <Suspense fallback={<LoadingScreen />}>
      <RoundCompleteScreen
        language={prefs.language}
        newSticker={newStickerItem}
        allStickersComplete={unlockedStickers.length >= catalog.items.length}
        onPlayAgain={handlePlayAgain}
        onBackHome={handleHome}
      />
      </Suspense>
    );
  }

  if (!currentQuestion) {
    return <ErrorFallback onRetry={handleHome} />;
  }

  return (
    <PlayingScreen
      catalog={catalog}
      question={currentQuestion}
      screen={state.screen}
      completedStars={state.completedStars}
      lastWrongCardId={state.lastWrongCardId}
      language={prefs.language}
      onHome={handleHome}
      onReplaySpeaker={() => {
        audioController.unlock();
        dispatch({ type: 'TAP_SPEAKER' });
      }}
      onTapCard={(cardId) => {
        audioController.unlock();
        dispatch({ type: 'TAP_CARD', cardId });
      }}
    />
  );
};
