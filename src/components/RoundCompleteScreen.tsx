import React from 'react';
import { GAME_CONFIG } from '../config/constants.ts';
import type { CatalogItem, Language } from '../core/catalogSchema.ts';
import { ConfettiLayer, HomeIcon, ReplayIcon, SoundBuddyMascot, StarIcon } from './Icons.tsx';
import { StorybookBackdrop } from './StorybookBackdrop.tsx';

interface RoundCompleteScreenProps {
  language: Language;
  newSticker?: CatalogItem | null;
  allStickersComplete?: boolean;
  onPlayAgain: () => void;
  onBackHome: () => void;
}

export const RoundCompleteScreen: React.FC<RoundCompleteScreenProps> = ({
  language,
  newSticker = null,
  allStickersComplete = false,
  onPlayAgain,
  onBackHome,
}) => {
  const starOffsets = ['translate-y-4 -rotate-12', 'translate-y-1 -rotate-6', '-translate-y-2 scale-125', 'translate-y-1 rotate-6', 'translate-y-4 rotate-12'];

  return (
    <main
      data-testid="screen-round-complete"
      className="game-surface safe-screen relative flex min-h-dvh w-full flex-col items-center justify-center gap-6 sm:gap-8 sm:px-6 sm:py-8"
    >
      <StorybookBackdrop variant="celebrate" />
      <ConfettiLayer />

      <div className="relative z-20 flex flex-col items-center gap-5 sm:gap-6">
        {/* Joyful curved 5-star arc */}
        <div
          className="flex items-end justify-center gap-0.5 sm:gap-3"
          aria-label="5 / 5"
        >
          {Array.from({ length: GAME_CONFIG.ROUND_LENGTH }, (_, idx) => (
            <div key={idx} className={starOffsets[idx] ?? ''}>
              <StarIcon
                filled
                className="h-10 w-10 sm:h-16 sm:w-16"
              />
            </div>
          ))}
        </div>

        {/* Happy mascot cheering + newly unlocked sticker badge */}
        <div className="flex items-center justify-center gap-3 sm:gap-5">
          <SoundBuddyMascot
            happy
            className="anim-mascot-bob h-28 w-32 drop-shadow-[0_14px_22px_rgba(217,119,6,0.28)] sm:h-44 sm:w-48"
          />
          {newSticker && (
            <div
              data-testid="new-sticker-reward"
              className={`anim-star-pop relative flex h-24 w-24 flex-col items-center justify-center overflow-hidden rounded-[1.75rem] border-[4px] border-white bg-[#FFFDF8] shadow-[0_8px_0_#F59E0B,0_16px_28px_-8px_rgba(217,119,6,0.4)] sm:h-32 sm:w-32 sm:rounded-[2rem] sm:border-[5px] ${
                newSticker.image.endsWith('.webp') ? 'p-0' : 'p-2 sm:p-2.5'
              }`}
            >
              <img
                src={newSticker.image}
                alt={newSticker.label[language]}
                className={
                  newSticker.image.endsWith('.webp')
                    ? 'h-full w-full object-cover'
                    : 'h-4/5 w-4/5 object-contain'
                }
              />
              <span
                className={`${
                  newSticker.image.endsWith('.webp') ? 'absolute bottom-1.5 rounded-full bg-white/95 px-2 py-0.5 shadow-xs' : ''
                } text-[11px] font-extrabold text-amber-700`}
              >
                {allStickersComplete ? '15/15 ★' : '+1 ★'}
              </span>
            </div>
          )}
          {!newSticker && allStickersComplete && (
            <div
              data-testid="all-stickers-complete-badge"
              className="anim-star-pop flex h-20 items-center gap-2 rounded-[1.75rem] border-[4px] border-white bg-gradient-to-b from-amber-300 to-amber-500 px-4 text-white shadow-[0_8px_0_#B45309,0_16px_28px_-8px_rgba(217,119,6,0.4)] sm:h-24 sm:rounded-[2rem] sm:border-[5px] sm:px-5"
            >
              <StarIcon filled className="h-8 w-8 sm:h-9 sm:w-9" />
              <span className="text-lg font-extrabold sm:text-xl">
                {language === 'id' ? 'Lengkap!' : 'Complete!'}
              </span>
            </div>
          )}
        </div>

        {/* Big tactile action buttons */}
        <div className="mt-2 flex items-center justify-center gap-5 sm:gap-7">
          <button
            type="button"
            data-testid="btn-play-again"
            aria-label={language === 'id' ? 'Main Lagi' : 'Play Again'}
            onClick={onPlayAgain}
            className="flex h-24 w-24 items-center justify-center rounded-[1.85rem] border-[5px] border-white bg-gradient-to-b from-emerald-400 to-emerald-600 shadow-[0_10px_0_#047857,0_20px_32px_-8px_rgba(16,185,129,0.45)] transition-transform hover:scale-105 active:translate-y-1.5 sm:h-32 sm:w-32 sm:rounded-[2.25rem] sm:border-[6px]"
          >
            <ReplayIcon className="h-12 w-12 sm:h-16 sm:w-16" />
          </button>

          <button
            type="button"
            data-testid="btn-back-home"
            aria-label={language === 'id' ? 'Beranda' : 'Home'}
            onClick={onBackHome}
            className="flex h-24 w-24 items-center justify-center rounded-[1.85rem] border-[5px] border-white bg-gradient-to-b from-amber-300 to-amber-500 shadow-[0_10px_0_#B45309,0_20px_32px_-8px_rgba(217,119,6,0.4)] transition-transform hover:scale-105 active:translate-y-1.5 sm:h-32 sm:w-32 sm:rounded-[2.25rem] sm:border-[6px]"
          >
            <HomeIcon className="h-12 w-12 sm:h-16 sm:w-16" />
          </button>
        </div>
      </div>
    </main>
  );
};
