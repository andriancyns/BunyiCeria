import { z } from 'zod';
import { GAME_CONFIG } from '../config/constants.ts';
import { ChoiceModeSchema, LanguageSchema } from './catalogSchema.ts';

export const PrefsSchema = z.object({
  prefsVersion: z.literal(GAME_CONFIG.PREFS_VERSION),
  language: LanguageSchema,
  feedbackSfxEnabled: z.boolean(),
  voEnabled: z.boolean(),
  choiceMode: ChoiceModeSchema,
});

export type Prefs = z.infer<typeof PrefsSchema>;

export const DEFAULT_PREFS: Prefs = {
  prefsVersion: GAME_CONFIG.PREFS_VERSION,
  language: 'id',
  feedbackSfxEnabled: true,
  voEnabled: true,
  choiceMode: 'auto',
};
