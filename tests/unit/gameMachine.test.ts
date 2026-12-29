import { describe, expect, it } from 'vitest';
import catalogJson from '../../public/catalog.json' with { type: 'json' };
import { GAME_CONFIG } from '../../src/config/constants.ts';
import { CatalogSchema } from '../../src/core/catalogSchema.ts';
import {
  gameReducer,
  getCurrentQuestion,
  INITIAL_GAME_STATE,
} from '../../src/core/gameMachine.ts';

const catalog = CatalogSchema.parse(catalogJson);
const fixedRng = () => 0.1;

describe('gameMachine', () => {
  it('completes a full 5-question round and tracks stars & lastRoundItemIds', () => {
    let state = gameReducer(INITIAL_GAME_STATE, { type: 'LOAD_SUCCESS' });
    expect(state.screen).toBe('Home');

    state = gameReducer(state, {
      type: 'START_ROUND',
      catalog,
      categoryId: 'mix',
      choiceMode: 'auto',
      rng: fixedRng,
    });
    expect(state.screen).toBe('PlayingIntro');

    for (let i = 0; i < GAME_CONFIG.ROUND_LENGTH; i += 1) {
      state = gameReducer(state, { type: 'INTRO_AUDIO_FINISHED', seqId: state.audioSeqId });
      expect(state.screen).toBe('WaitingTap');

      const q = getCurrentQuestion(state)!;
      state = gameReducer(state, { type: 'TAP_CARD', cardId: q.targetId });
      expect(state.screen).toBe('CorrectCelebration');
      expect(state.completedStars).toBe(i + 1);

      // Spam taps during celebration are ignored
      const spam = gameReducer(state, { type: 'TAP_CARD', cardId: q.targetId });
      expect(spam.completedStars).toBe(i + 1);

      state = gameReducer(state, { type: 'CORRECT_HOLD_COMPLETE', seqId: state.audioSeqId });
    }

    expect(state.screen).toBe('RoundComplete');
    expect(state.lastRoundItemIds).toHaveLength(5);

    // Play again starts fresh round
    state = gameReducer(state, {
      type: 'PLAY_AGAIN',
      catalog,
      choiceMode: 'auto',
      rng: fixedRng,
    });
    expect(state.screen).toBe('PlayingIntro');
    expect(state.completedStars).toBe(0);
  });

  it('caps auto-replays at MAX_AUTO_REPLAYS_PER_QUESTION and resets on speaker tap', () => {
    let state = gameReducer(INITIAL_GAME_STATE, { type: 'LOAD_SUCCESS' });
    state = gameReducer(state, {
      type: 'START_ROUND',
      catalog,
      categoryId: 'animals',
      choiceMode: '2',
      rng: fixedRng,
    });
    state = gameReducer(state, { type: 'INTRO_AUDIO_FINISHED', seqId: state.audioSeqId });

    for (let i = 1; i <= GAME_CONFIG.MAX_AUTO_REPLAYS_PER_QUESTION; i += 1) {
      state = gameReducer(state, { type: 'AUTO_REPLAY_TRIGGERED', seqId: state.audioSeqId });
      expect(state.screen).toBe('PlayingIntro');
      expect(state.autoReplayCount).toBe(i);
      state = gameReducer(state, { type: 'INTRO_AUDIO_FINISHED', seqId: state.audioSeqId });
    }

    // 4th auto-replay ignored
    const afterCap = gameReducer(state, {
      type: 'AUTO_REPLAY_TRIGGERED',
      seqId: state.audioSeqId,
    });
    expect(afterCap).toBe(state);

    // Speaker tap resets counter and bumps audioSeqId
    const prevSeq = state.audioSeqId;
    state = gameReducer(state, { type: 'TAP_SPEAKER' });
    expect(state.autoReplayCount).toBe(0);
    expect(state.audioSeqId).toBeGreaterThan(prevSeq);
  });

  it('ignores stale seqId callbacks and stops cleanly on HOME_PRESSED', () => {
    let state = gameReducer(INITIAL_GAME_STATE, { type: 'LOAD_SUCCESS' });
    state = gameReducer(state, {
      type: 'START_ROUND',
      catalog,
      categoryId: 'vehicles',
      choiceMode: 'auto',
      rng: fixedRng,
    });

    const staleSeq = state.audioSeqId;
    state = gameReducer(state, { type: 'TAP_SPEAKER' });
    const afterStale = gameReducer(state, { type: 'INTRO_AUDIO_FINISHED', seqId: staleSeq });
    expect(afterStale.screen).toBe('PlayingIntro');

    const home = gameReducer(state, { type: 'HOME_PRESSED' });
    expect(home.screen).toBe('Home');
    expect(home.round).toBeNull();
    expect(home.audioSeqId).toBeGreaterThan(state.audioSeqId);
  });

  it('allows eager card tap during PlayingIntro and cancels intro audio', () => {
    let state = gameReducer(INITIAL_GAME_STATE, { type: 'LOAD_SUCCESS' });
    state = gameReducer(state, {
      type: 'START_ROUND',
      catalog,
      categoryId: 'animals',
      choiceMode: '2',
      rng: fixedRng,
    });
    expect(state.screen).toBe('PlayingIntro');
    const introSeq = state.audioSeqId;
    const q = getCurrentQuestion(state)!;

    state = gameReducer(state, { type: 'TAP_CARD', cardId: q.targetId });
    expect(state.screen).toBe('CorrectCelebration');
    expect(state.completedStars).toBe(1);
    expect(state.audioSeqId).toBeGreaterThan(introSeq);
  });
});
