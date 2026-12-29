import React, { useRef, useState } from 'react';
import { pickItemSfx, type AudioClip, type Catalog, type Language } from '../core/catalogSchema.ts';
import { audioController } from '../services/audioController.ts';
import { ConfettiLayer, FallbackItemIcon, HomeIcon, StarIcon } from './Icons.tsx';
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
  const allComplete = catalog.items.length > 0 && unlockedSet.size >= catalog.items.length;
  const [popId, setPopId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const seqRef = useRef<number>(0);

  const handleTapUnlocked = (itemId: string) => {
    if (!unlockedSet.has(itemId)) return;
    const item = catalog.items.find((i) => i.id === itemId);
    if (!item) return;
    audioController.unlock();
    const seq = audioController.nextSeqId();
    seqRef.current = seq;
    setPopId(itemId);
    const clips: AudioClip[] = [pickItemSfx(item)];
    if (voEnabled) clips.push(item.vo[language]);
    void audioController.playSequence(clips, seq).then(() => {
      if (seqRef.current === seq) setPopId(null);
    });
  };

  const handleHome = () => {
    seqRef.current = audioController.nextSeqId();
    onBackHome();
  };

  return (
    <main
      data-testid="screen-sticker-book"
      className="game-surface safe-screen relative flex min-h-dvh w-full flex-col items-center sm:px-6 sm:pb-10 sm:pt-3"
    >
      <StorybookBackdrop variant="celebrate" />
      {allComplete && <ConfettiLayer />}

      <header className="relative z-10 mb-4 flex w-full max-w-5xl items-center justify-between gap-2 sm:mb-5 sm:gap-3">
        <button
          type="button"
          data-testid="btn-sticker-home"
          aria-label={language === 'id' ? 'Kembali ke Beranda' : 'Back to Home'}
          onClick={handleHome}
          className="toy-pill-nav flex h-16 w-16 shrink-0 items-center justify-center rounded-[1.5rem] sm:h-24 sm:w-24 sm:rounded-[1.75rem]"
        >
          <HomeIcon className="h-9 w-9 sm:h-12 sm:w-12" />
        </button>

        <div
          data-testid="sticker-book-counter"
          className="star-tray flex items-center gap-1.5 rounded-full px-3.5 py-2 text-base font-extrabold text-[#92400E] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-xl"
        >
          <StarIcon filled className="h-6 w-6 sm:h-8 sm:w-8" />
          <span>
            {unlockedSet.size} / {catalog.items.length}
          </span>
          {allComplete && (
            <span
              data-testid="sticker-complete-badge"
              className="ml-0.5 rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-extrabold text-white shadow-xs sm:ml-1 sm:px-2.5 sm:text-xs"
            >
              {language === 'id' ? 'Lengkap!' : 'Complete!'}
            </span>
          )}
        </div>

        <div className="hidden h-24 w-24 shrink-0 sm:block" aria-hidden="true" />
      </header>

      <section className="relative z-10 grid w-full max-w-5xl grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6">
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
              className={`relative flex aspect-square flex-col items-center justify-center overflow-hidden rounded-[1.35rem] border-[4px] border-white transition sm:rounded-[2rem] sm:border-[5px] ${
                unlocked && item.image.endsWith('.webp') ? 'p-0' : 'p-2.5 sm:p-4'
              } ${
                unlocked
                  ? `bg-[#FFFDF8] shadow-[0_8px_0_#E6C57A,0_14px_26px_-8px_rgba(74,46,27,0.2)] hover:scale-105 active:translate-y-1 ${
                      popping ? 'anim-bounce-celebrate' : ''
                    }`
                  : 'bg-white/45 shadow-inner cursor-default'
              }`}
            >
              {popping && (
                <span
                  data-testid="sticker-ripple"
                  className="anim-ripple pointer-events-none absolute inset-2 rounded-[1.5rem] border-4 border-amber-400/80"
                  aria-hidden="true"
                />
              )}
              {failedImages[item.image] ? (
                <FallbackItemIcon
                  className={unlocked ? 'h-4/5 w-4/5' : 'h-4/5 w-4/5 opacity-20 brightness-0'}
                />
              ) : (
                <img
                  src={item.image}
                  alt=""
                  draggable={false}
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [item.image]: true }))
                  }
                  className={
                    unlocked
                      ? item.image.endsWith('.webp')
                        ? 'h-full w-full object-cover'
                        : 'h-4/5 w-4/5 object-contain drop-shadow-[0_6px_8px_rgba(74,46,27,0.16)]'
                      : 'h-4/5 w-4/5 object-contain opacity-20 brightness-0'
                  }
                />
              )}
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
