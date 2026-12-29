import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { validateCatalogOnDisk } from '../../scripts/validate-catalog.ts';
import { pickItemSfx, pickRandomClip, type CatalogItem } from '../../src/core/catalogSchema.ts';

const tempDirs: string[] = [];

function makeTempCatalogFixture(catalogOverride: unknown, createFiles = true): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bunyiceria-val-'));
  tempDirs.push(dir);
  const pub = path.join(dir, 'public');
  fs.mkdirSync(pub, { recursive: true });
  fs.writeFileSync(path.join(pub, 'catalog.json'), JSON.stringify(catalogOverride, null, 2));

  if (createFiles) {
    const files = [
      'assets/categories/animals.svg',
      'assets/items/cat.svg',
      'assets/audio/sfx/cat.mp3',
      'assets/audio/sys.mp3',
    ];
    for (const f of files) {
      const full = path.join(pub, f);
      fs.mkdirSync(path.dirname(full), { recursive: true });
      fs.writeFileSync(full, 'ok');
    }
  }
  return dir;
}

function baseCatalog() {
  return {
    schemaVersion: '1.0',
    systemAudio: {
      promptGuess: {
        id: { src: '/assets/audio/sys.mp3', gain: 1 },
        en: { src: '/assets/audio/sys.mp3', gain: 1 },
      },
      feedbackCorrectVo: {
        id: [{ src: '/assets/audio/sys.mp3', gain: 1 }],
        en: [{ src: '/assets/audio/sys.mp3', gain: 1 }],
      },
      feedbackTryAgain: {
        id: { src: '/assets/audio/sys.mp3', gain: 1 },
        en: { src: '/assets/audio/sys.mp3', gain: 1 },
      },
      feedbackCorrectSfx: { src: '/assets/audio/sys.mp3', gain: 1 },
      feedbackWrongSfx: { src: '/assets/audio/sys.mp3', gain: 1 },
      roundCompleteSfx: { src: '/assets/audio/sys.mp3', gain: 1 },
      roundCompleteVo: {
        id: { src: '/assets/audio/sys.mp3', gain: 1 },
        en: { src: '/assets/audio/sys.mp3', gain: 1 },
      },
      uiTapSfx: { src: '/assets/audio/sys.mp3', gain: 0.6 },
    },
    categories: [
      {
        id: 'animals',
        label: { id: 'Hewan', en: 'Animals' },
        icon: '/assets/categories/animals.svg',
        accentColor: '#F59E0B',
      },
    ],
    items: [
      {
        id: 'cat',
        categoryId: 'animals',
        label: { id: 'Kucing', en: 'Cat' },
        image: '/assets/items/cat.svg',
        sfx: { src: '/assets/audio/sfx/cat.mp3', gain: 1 },
        confusableWith: [] as string[],
      },
    ],
  };
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const d = tempDirs.pop()!;
    fs.rmSync(d, { recursive: true, force: true });
  }
});

describe('catalogValidator', () => {
  it('passes on the real public/catalog.json', () => {
    const result = validateCatalogOnDisk(process.cwd());
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it('fails on duplicate item IDs', () => {
    const c = baseCatalog();
    c.items.push({ ...c.items[0]! });
    const res = validateCatalogOnDisk(makeTempCatalogFixture(c));
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes('Duplicate item id'))).toBe(true);
  });

  it('fails on unknown confusableWith id', () => {
    const c = baseCatalog();
    c.items[0]!.confusableWith = ['nonexistent'];
    const res = validateCatalogOnDisk(makeTempCatalogFixture(c));
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes('unknown confusableWith'))).toBe(true);
  });

  it('fails on missing asset files', () => {
    const res = validateCatalogOnDisk(makeTempCatalogFixture(baseCatalog(), false));
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes('Missing'))).toBe(true);
  });

  it('fails on unsafe gain > 1.5', () => {
    const c = baseCatalog();
    c.items[0]!.sfx.gain = 2.0;
    const res = validateCatalogOnDisk(makeTempCatalogFixture(c));
    expect(res.valid).toBe(false);
  });

  it('picks base sfx or variants via pickItemSfx', () => {
    const item: CatalogItem = {
      id: 'dog',
      categoryId: 'animals',
      label: { id: 'Anjing', en: 'Dog' },
      image: '/assets/items/dog.webp',
      sfx: { src: '/assets/audio/sfx/dog.mp3', gain: 1 },
      sfxVariants: [
        { src: '/assets/audio/sfx/dog_2.mp3', gain: 0.9 },
      ],
      confusableWith: [],
    };
    expect(pickItemSfx(item, () => 0.1).src).toBe('/assets/audio/sfx/dog.mp3');
    expect(pickItemSfx(item, () => 0.9).src).toBe('/assets/audio/sfx/dog_2.mp3');
  });

  it('picks a clip deterministically via pickRandomClip', () => {
    const clips = [
      { src: '/assets/audio/system/id/correct_1.mp3', gain: 1 },
      { src: '/assets/audio/system/id/correct_2.mp3', gain: 1 },
    ];
    expect(pickRandomClip(clips, () => 0.0).src).toBe('/assets/audio/system/id/correct_1.mp3');
    expect(pickRandomClip(clips, () => 0.75).src).toBe('/assets/audio/system/id/correct_2.mp3');
  });
});
