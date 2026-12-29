import { z } from 'zod';
import { GAME_CONFIG } from '../config/constants.ts';

export const LanguageSchema = z.enum(['id', 'en']);
export type Language = z.infer<typeof LanguageSchema>;

export const ChoiceModeSchema = z.enum(['auto', '2', '3']);
export type ChoiceMode = z.infer<typeof ChoiceModeSchema>;

export const AudioClipSchema = z.object({
  src: z.string().min(1).startsWith('/'),
  gain: z
    .number()
    .finite()
    .min(GAME_CONFIG.MIN_SAFE_GAIN)
    .max(GAME_CONFIG.MAX_SAFE_GAIN)
    .optional()
    .default(1.0),
});
export type AudioClip = z.infer<typeof AudioClipSchema>;

export const LocalizedAudioSchema = z.object({
  id: AudioClipSchema,
  en: AudioClipSchema,
});
export type LocalizedAudio = z.infer<typeof LocalizedAudioSchema>;

export const LocalizedTextSchema = z.object({
  id: z.string().min(1),
  en: z.string().min(1),
});
export type LocalizedText = z.infer<typeof LocalizedTextSchema>;

export const LocalizedAudioListSchema = z.object({
  id: z.array(AudioClipSchema).min(1),
  en: z.array(AudioClipSchema).min(1),
});
export type LocalizedAudioList = z.infer<typeof LocalizedAudioListSchema>;

export const SystemAudioSchema = z.object({
  promptGuess: LocalizedAudioSchema,
  feedbackCorrectVo: LocalizedAudioListSchema,
  feedbackTryAgain: LocalizedAudioSchema,
  feedbackCorrectSfx: AudioClipSchema,
  feedbackWrongSfx: AudioClipSchema,
  roundCompleteSfx: AudioClipSchema,
  roundCompleteVo: LocalizedAudioSchema,
  uiTapSfx: AudioClipSchema,
});
export type SystemAudio = z.infer<typeof SystemAudioSchema>;

export const CategorySchema = z.object({
  id: z.string().min(1),
  label: LocalizedTextSchema,
  icon: z.string().min(1).startsWith('/'),
  accentColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
});
export type Category = z.infer<typeof CategorySchema>;

export const CatalogItemSchema = z.object({
  id: z.string().min(1),
  categoryId: z.string().min(1),
  label: LocalizedTextSchema,
  image: z.string().min(1).startsWith('/'),
  sfx: AudioClipSchema,
  sfxVariants: z.array(AudioClipSchema).optional().default([]),
  confusableWith: z.array(z.string().min(1)),
});
export type CatalogItem = z.infer<typeof CatalogItemSchema>;

export function pickRandomClip(
  clips: readonly AudioClip[],
  rng: () => number = Math.random,
): AudioClip {
  if (clips.length === 0) {
    throw new Error('pickRandomClip requires at least one clip');
  }
  const idx = Math.floor(rng() * clips.length);
  return clips[Math.min(Math.max(idx, 0), clips.length - 1)]!;
}

export function pickItemSfx(
  item: CatalogItem,
  rng: () => number = Math.random,
): AudioClip {
  const variants = item.sfxVariants;
  if (!variants || variants.length === 0) return item.sfx;
  return pickRandomClip([item.sfx, ...variants], rng);
}

export const CatalogSchema = z.object({
  schemaVersion: z.string().min(1),
  systemAudio: SystemAudioSchema,
  categories: z.array(CategorySchema).min(1),
  items: z.array(CatalogItemSchema).min(1),
});
export type Catalog = z.infer<typeof CatalogSchema>;

export function validateCatalogIntegrity(catalog: Catalog): string[] {
  const errors: string[] = [];

  const categoryIds = new Set<string>();
  for (const cat of catalog.categories) {
    if (categoryIds.has(cat.id)) {
      errors.push(`Duplicate category id: "${cat.id}"`);
    }
    categoryIds.add(cat.id);
  }

  const itemIds = new Set<string>();
  for (const item of catalog.items) {
    if (itemIds.has(item.id)) {
      errors.push(`Duplicate item id: "${item.id}"`);
    }
    itemIds.add(item.id);

    if (!categoryIds.has(item.categoryId)) {
      errors.push(`Item "${item.id}" references unknown categoryId: "${item.categoryId}"`);
    }
  }

  for (const item of catalog.items) {
    const seen = new Set<string>();
    for (const confusableId of item.confusableWith) {
      if (confusableId === item.id) {
        errors.push(`Item "${item.id}" cannot list itself in confusableWith`);
      } else if (!itemIds.has(confusableId)) {
        errors.push(`Item "${item.id}" references unknown confusableWith id: "${confusableId}"`);
      } else if (seen.has(confusableId)) {
        errors.push(`Item "${item.id}" has duplicate confusableWith id: "${confusableId}"`);
      }
      seen.add(confusableId);
    }
  }

  return errors;
}

export function collectCatalogAssetPaths(catalog: Catalog): {
  categories: string[];
  items: string[];
  sfx: string[];
  vo: string[];
  system: string[];
} {
  const categories = catalog.categories.map((c) => c.icon);
  const items = catalog.items.map((i) => i.image);
  const sfx = catalog.items.flatMap((i) => [
    i.sfx.src,
    ...(i.sfxVariants?.map((v) => v.src) ?? []),
  ]);
  const sys = catalog.systemAudio;
  const system = [
    sys.promptGuess.id.src,
    sys.promptGuess.en.src,
    ...sys.feedbackCorrectVo.id.map((c) => c.src),
    ...sys.feedbackCorrectVo.en.map((c) => c.src),
    sys.feedbackTryAgain.id.src,
    sys.feedbackTryAgain.en.src,
    sys.feedbackCorrectSfx.src,
    sys.feedbackWrongSfx.src,
    sys.roundCompleteSfx.src,
    sys.roundCompleteVo.id.src,
    sys.roundCompleteVo.en.src,
    sys.uiTapSfx.src,
  ];
  return { categories, items, sfx, vo: [], system };
}
