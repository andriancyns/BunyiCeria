import { z } from 'zod';
import { GAME_CONFIG } from '../config/constants.ts';
import { ChoiceModeSchema, LanguageSchema } from './catalogSchema.ts';

export const AutoReplayDelaySchema = z.union([
  z.literal(6000),
  z.literal(9000),
  z.literal(12000),
]);
export type AutoReplayDelayMs = z.infer<typeof AutoReplayDelaySchema>;

export const PrefsSchema = z.object({
  prefsVersion: z.literal(GAME_CONFIG.PREFS_VERSION),
  language: LanguageSchema,
  feedbackSfxEnabled: z.boolean(),
  voEnabled: z.boolean(),
  choiceMode: ChoiceModeSchema,
  autoReplayEnabled: z.boolean().default(true),
  autoReplayDelayMs: AutoReplayDelaySchema.default(GAME_CONFIG.AUTO_REPLAY_DELAY_MS),
});

export type Prefs = z.infer<typeof PrefsSchema>;

export const DEFAULT_PREFS: Prefs = {
  prefsVersion: GAME_CONFIG.PREFS_VERSION,
  language: 'id',
  feedbackSfxEnabled: true,
  voEnabled: true,
  choiceMode: 'auto',
  autoReplayEnabled: true,
  autoReplayDelayMs: GAME_CONFIG.AUTO_REPLAY_DELAY_MS,
};
