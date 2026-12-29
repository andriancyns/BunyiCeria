import React, { useRef, useState } from 'react';
import type { AudioClip, Catalog, Language } from '../core/catalogSchema.ts';
import { audioController } from '../services/audioController.ts';
import { HomeIcon, StarIcon } from './Icons.tsx';
import { StorybookBackdrop } from './StorybookBackdrop.tsx';

interface StickerBookScreenProps {
  catalog: Catalog;
  unlockedIds: readonly string[];
  language: Language;
  voEnabled: boolean;
  onBackHome: () => void;
}

export const StickerBookScreen: React.FC<StickerBookScreenProps> = ({
  catalog,
  unlockedIds,
  language,
  voEnabled,
  onBackHome,
}) => {
  const unlockedSet = new Set(unlockedIds);
  const [popId, setPopId] = useState<string | null>(null);
  const seqRef = useRef(2000);

  const handleTapUnlocked = (itemId: string) => {
    if (!unlockedSet.has(itemId)) return;
    const item = catalog.items.find((i) => i.id === itemId);
    if (!item) return;
    audioController.unlock();
    const seq = ++seqRef.current;
    audioController.setActiveSeqId(seq);
    setPopId(itemId);
    const clips: AudioClip[] = [item.sfx];
    if (voEnabled) clips.push(item.vo[language]);
    void audioController.playSequence(clips, seq).then(() => {
      if (seqRef.current === seq) setPopId(null);
    });
  };

  const handleHome = () => {
    seqRef.current += 1;
    audioController.stopAll();
    onBackHome();
  };

  return (
    <main
      data-testid="screen-sticker-book"
      className="game-surface relative flex min-h-dvh w-full flex-col items-center px-4 pb-8 pt-3 sm:px-6 sm:pb-10"
    >
      <StorybookBackdrop variant="celebrate" />

      <header className="relative z-10 mb-5 flex w-full max-w-5xl items-center justify-between gap-3">
        <button
          type="button"
          data-testid="btn-sticker-home"
          aria-label={language === 'id' ? 'Kembali ke Beranda' : 'Back to Home'}
          onClick={handleHome}
          className="toy-pill-nav flex h-20 w-20 shrink-0 items-center justify-center rounded-[1.75rem] sm:h-24 sm:w-24"
        >
          <HomeIcon className="h-10 w-10 sm:h-12 sm:w-12" />
        </button>

        <div className="star-tray flex items-center gap-2 rounded-full px-5 py-2.5 text-xl font-extrabold text-[#92400E]">
          <StarIcon filled className="h-8 w-8" />
          <span>
            {unlockedSet.size} / {catalog.items.length}
          </span>
        </div>

        <div className="hidden h-24 w-24 shrink-0 sm:block" aria-hidden="true" />
      </header>

      <section className="relative z-10 grid w-full max-w-5xl grid-cols-3 gap-3.5 sm:grid-cols-4 sm:gap-5 md:grid-cols-5">
        {catalog.items.map((item) => {
          const unlocked = unlockedSet.has(item.id);
          const popping = popId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              disabled={!unlocked}
              aria-label={unlocked ? item.label[language] : '?'}
              onClick={() => handleTapUnlocked(item.id)}
              className={`relative flex aspect-square flex-col items-center justify-center overflow-hidden rounded-[2rem] border-[5px] border-white transition ${
                unlocked && item.image.endsWith('.webp') ? 'p-0' : 'p-3 sm:p-4'
              } ${
                unlocked
                  ? `bg-[#FFFDF8] shadow-[0_8px_0_#E6C57A,0_14px_26px_-8px_rgba(74,46,27,0.2)] hover:scale-105 active:translate-y-1 ${
                      popping ? 'anim-bounce-celebrate' : ''
                    }`
                  : 'bg-white/45 shadow-inner cursor-default'
              }`}
            >
              <img
                src={item.image}
                alt=""
                draggable={false}
                className={
                  unlocked
                    ? item.image.endsWith('.webp')
                      ? 'h-full w-full object-cover'
                      : 'h-4/5 w-4/5 object-contain drop-shadow-[0_6px_8px_rgba(74,46,27,0.16)]'
                    : 'h-4/5 w-4/5 object-contain opacity-20 brightness-0'
                }
              />
              {!unlocked && (
                <span className="absolute text-3xl font-extrabold text-[#9A7A5F]/60" aria-hidden="true">
                  ?
                </span>
              )}
              {unlocked && (
                <span className="absolute right-2 top-2">
                  <StarIcon filled className="h-5 w-5" />
                </span>
              )}
            </button>
          );
        })}
      </section>
    </main>
  );
};
