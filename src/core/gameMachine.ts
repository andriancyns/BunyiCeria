import { GAME_CONFIG } from '../config/constants.ts';
import type { Catalog, ChoiceMode } from './catalogSchema.ts';
import {
  createRound,
  type CategorySelection,
  type RoundQuestion,
  type RoundState,
} from './roundGenerator.ts';
import { applyCardTap } from './scaffolding.ts';

export type ScreenState =
  | 'Loading'
  | 'ErrorFallback'
  | 'Home'
  | 'ParentGateHold'
  | 'ParentSettings'
  | 'PlayingIntro'
  | 'WaitingTap'
  | 'WrongFeedback'
  | 'CorrectCelebration'
  | 'RoundComplete';

export interface GameState {
  screen: ScreenState;
  round: RoundState | null;
  lastRoundItemIds: string[];
  lastCategoryId: CategorySelection;
  audioSeqId: number;
  autoReplayCount: number;
  lastWrongCardId: string | null;
  completedStars: number;
  errorMessage: string | null;
}

export type GameEvent =
  | { type: 'LOAD_SUCCESS' }
  | { type: 'LOAD_ERROR'; message: string }
  | { type: 'RETRY_LOAD' }
  | { type: 'PARENT_GATE_START' }
  | { type: 'PARENT_GATE_CANCEL' }
  | { type: 'PARENT_GATE_COMPLETE' }
  | { type: 'PARENT_SETTINGS_CLOSE' }
  | {
      type: 'START_ROUND';
      catalog: Catalog;
      categoryId: CategorySelection;
      choiceMode: ChoiceMode;
      rng?: () => number;
    }
  | { type: 'PLAY_AGAIN'; catalog: Catalog; choiceMode: ChoiceMode; rng?: () => number }
  | { type: 'HOME_PRESSED' }
  | { type: 'INTRO_AUDIO_FINISHED'; seqId: number }
  | { type: 'TAP_SPEAKER' }
  | { type: 'AUTO_REPLAY_TRIGGERED'; seqId: number }
  | { type: 'TAP_CARD'; cardId: string }
  | { type: 'WRONG_FEEDBACK_FINISHED'; seqId: number }
  | { type: 'CORRECT_HOLD_COMPLETE'; seqId: number }
  | { type: 'APP_HIDDEN' };

export const INITIAL_GAME_STATE: GameState = {
  screen: 'Loading',
  round: null,
  lastRoundItemIds: [],
  lastCategoryId: 'mix',
  audioSeqId: 0,
  autoReplayCount: 0,
  lastWrongCardId: null,
  completedStars: 0,
  errorMessage: null,
};

export function getCurrentQuestion(state: GameState): RoundQuestion | null {
  if (!state.round) return null;
  return state.round.questions[state.round.currentIndex] ?? null;
}

function startNewRound(
  state: GameState,
  catalog: Catalog,
  categoryId: CategorySelection,
  choiceMode: ChoiceMode,
  rng?: () => number,
): GameState {
  const round = createRound(catalog, categoryId, state.lastRoundItemIds, choiceMode, rng);
  return {
    ...state,
    screen: 'PlayingIntro',
    round,
    lastCategoryId: categoryId,
    audioSeqId: state.audioSeqId + 1,
    autoReplayCount: 0,
    lastWrongCardId: null,
    completedStars: 0,
    errorMessage: null,
  };
}

export function gameReducer(state: GameState, event: GameEvent): GameState {
  switch (event.type) {
    case 'LOAD_SUCCESS':
      if (state.screen !== 'Loading') return state;
      return {
        ...state,
        screen: 'Home',
        errorMessage: null,
      };

    case 'LOAD_ERROR':
      return {
        ...state,
        screen: 'ErrorFallback',
        audioSeqId: state.audioSeqId + 1,
        errorMessage: event.message,
      };

    case 'RETRY_LOAD':
      return {
        ...state,
        screen: 'Loading',
        audioSeqId: state.audioSeqId + 1,
        errorMessage: null,
      };

    case 'PARENT_GATE_START':
      if (state.screen !== 'Home') return state;
      return { ...state, screen: 'ParentGateHold' };

    case 'PARENT_GATE_CANCEL':
      if (state.screen !== 'ParentGateHold') return state;
      return { ...state, screen: 'Home' };

    case 'PARENT_GATE_COMPLETE':
      if (state.screen !== 'ParentGateHold') return state;
      return { ...state, screen: 'ParentSettings' };

    case 'PARENT_SETTINGS_CLOSE':
      if (state.screen !== 'ParentSettings') return state;
      return { ...state, screen: 'Home' };

    case 'START_ROUND':
      if (state.screen !== 'Home') return state;
      return startNewRound(state, event.catalog, event.categoryId, event.choiceMode, event.rng);

    case 'PLAY_AGAIN':
      if (state.screen !== 'RoundComplete') return state;
      return startNewRound(state, event.catalog, state.lastCategoryId, event.choiceMode, event.rng);

    case 'HOME_PRESSED':
      return {
        ...state,
        screen: 'Home',
        round: null,
        audioSeqId: state.audioSeqId + 1,
        autoReplayCount: 0,
        lastWrongCardId: null,
        completedStars: 0,
      };

    case 'INTRO_AUDIO_FINISHED':
      if (state.screen !== 'PlayingIntro' || event.seqId !== state.audioSeqId) return state;
      return {
        ...state,
        screen: 'WaitingTap',
        lastWrongCardId: null,
      };

    case 'TAP_SPEAKER':
      if (state.screen !== 'WaitingTap' && state.screen !== 'PlayingIntro') return state;
      return {
        ...state,
        screen: 'PlayingIntro',
        audioSeqId: state.audioSeqId + 1,
        autoReplayCount: 0,
        lastWrongCardId: null,
      };

    case 'AUTO_REPLAY_TRIGGERED':
      if (
        state.screen !== 'WaitingTap' ||
        event.seqId !== state.audioSeqId ||
        state.autoReplayCount >= GAME_CONFIG.MAX_AUTO_REPLAYS_PER_QUESTION
      ) {
        return state;
      }
      return {
        ...state,
        screen: 'PlayingIntro',
        audioSeqId: state.audioSeqId + 1,
        autoReplayCount: state.autoReplayCount + 1,
        lastWrongCardId: null,
      };

    case 'TAP_CARD': {
      if (
        (state.screen !== 'WaitingTap' && state.screen !== 'PlayingIntro') ||
        !state.round
      ) {
        return state;
      }
      const current = getCurrentQuestion(state);
      if (!current) return state;

      const { nextQuestion, outcome } = applyCardTap(current, event.cardId);
      if (outcome === 'ignored') return state;

      const nextQuestions = state.round.questions.map((q, idx) =>
        idx === state.round!.currentIndex ? nextQuestion : q,
      );
      const nextRound: RoundState = {
        ...state.round,
        questions: nextQuestions,
      };

      if (outcome === 'correct') {
        return {
          ...state,
          screen: 'CorrectCelebration',
          round: nextRound,
          audioSeqId: state.audioSeqId + 1,
          autoReplayCount: 0,
          lastWrongCardId: null,
          completedStars: state.completedStars + 1,
        };
      }

      return {
        ...state,
        screen: 'WrongFeedback',
        round: nextRound,
        audioSeqId: state.audioSeqId + 1,
        autoReplayCount: 0,
        lastWrongCardId: event.cardId,
      };
    }

    case 'WRONG_FEEDBACK_FINISHED':
      if (state.screen !== 'WrongFeedback' || event.seqId !== state.audioSeqId) return state;
      return {
        ...state,
        screen: 'PlayingIntro',
        audioSeqId: state.audioSeqId + 1,
        lastWrongCardId: null,
      };

    case 'CORRECT_HOLD_COMPLETE': {
      if (
        state.screen !== 'CorrectCelebration' ||
        event.seqId !== state.audioSeqId ||
        !state.round
      ) {
        return state;
      }
      const nextIndex = state.round.currentIndex + 1;
      if (nextIndex >= state.round.questions.length) {
        return {
          ...state,
          screen: 'RoundComplete',
          lastRoundItemIds: state.round.questions.map((q) => q.targetId),
          audioSeqId: state.audioSeqId + 1,
          autoReplayCount: 0,
          lastWrongCardId: null,
        };
      }
      return {
        ...state,
        screen: 'PlayingIntro',
        round: {
          ...state.round,
          currentIndex: nextIndex,
        },
        audioSeqId: state.audioSeqId + 1,
        autoReplayCount: 0,
        lastWrongCardId: null,
      };
    }

    case 'APP_HIDDEN':
      if (state.screen === 'ParentGateHold') {
        return {
          ...state,
          screen: 'Home',
          audioSeqId: state.audioSeqId + 1,
        };
      }
      if (state.screen === 'PlayingIntro') {
        return {
          ...state,
          screen: 'WaitingTap',
          audioSeqId: state.audioSeqId + 1,
        };
      }
      if (state.screen === 'WrongFeedback') {
        return {
          ...state,
          screen: 'WaitingTap',
          audioSeqId: state.audioSeqId + 1,
          lastWrongCardId: null,
        };
      }
      return {
        ...state,
        audioSeqId: state.audioSeqId + 1,
      };

    default:
      return state;
  }
}
