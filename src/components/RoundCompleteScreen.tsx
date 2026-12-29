import React from 'react';
import { GAME_CONFIG } from '../config/constants.ts';
import type { Language } from '../core/catalogSchema.ts';
import { ConfettiLayer, HomeIcon, ReplayIcon, SoundBuddyMascot, StarIcon } from './Icons.tsx';
import { StorybookBackdrop } from './StorybookBackdrop.tsx';

interface RoundCompleteScreenProps {
  language: Language;
  onPlayAgain: () => void;
  onBackHome: () => void;
}

export const RoundCompleteScreen: React.FC<RoundCompleteScreenProps> = ({
  language,
  onPlayAgain,
  onBackHome,
}) => {
  const starOffsets = ['translate-y-4 -rotate-12', 'translate-y-1 -rotate-6', '-translate-y-2 scale-125', 'translate-y-1 rotate-6', 'translate-y-4 rotate-12'];

  return (
    <main
      data-testid="screen-round-complete"
      className="game-surface relative flex min-h-dvh w-full flex-col items-center justify-center gap-8 px-6 py-8"
    >
      <StorybookBackdrop variant="celebrate" />
      <ConfettiLayer />

      <div className="relative z-20 flex flex-col items-center gap-6">
        {/* Joyful curved 5-star arc */}
        <div
          className="flex items-end justify-center gap-1 sm:gap-3"
          aria-label="5 / 5"
        >
          {Array.from({ length: GAME_CONFIG.ROUND_LENGTH }, (_, idx) => (
            <div key={idx} className={starOffsets[idx] ?? ''}>
              <StarIcon
                filled
                className="h-12 w-12 sm:h-16 sm:w-16"
              />
            </div>
          ))}
        </div>

        {/* Happy mascot cheering */}
        <SoundBuddyMascot
          happy
          className="anim-mascot-bob h-40 w-44 drop-shadow-[0_14px_22px_rgba(217,119,6,0.28)] sm:h-48 sm:w-52"
        />

        {/* Big tactile action buttons */}
        <div className="mt-2 flex items-center justify-center gap-7">
          <button
            type="button"
            data-testid="btn-play-again"
            aria-label={language === 'id' ? 'Main Lagi' : 'Play Again'}
            onClick={onPlayAgain}
            className="flex h-28 w-28 items-center justify-center rounded-[2.25rem] border-[6px] border-white bg-gradient-to-b from-emerald-400 to-emerald-600 shadow-[0_10px_0_#047857,0_20px_32px_-8px_rgba(16,185,129,0.45)] transition-transform hover:scale-105 active:translate-y-1.5 sm:h-32 sm:w-32"
          >
            <ReplayIcon className="h-16 w-16" />
          </button>

          <button
            type="button"
            data-testid="btn-back-home"
            aria-label={language === 'id' ? 'Beranda' : 'Home'}
            onClick={onBackHome}
            className="flex h-28 w-28 items-center justify-center rounded-[2.25rem] border-[6px] border-white bg-gradient-to-b from-amber-300 to-amber-500 shadow-[0_10px_0_#B45309,0_20px_32px_-8px_rgba(217,119,6,0.4)] transition-transform hover:scale-105 active:translate-y-1.5 sm:h-32 sm:w-32"
          >
            <HomeIcon className="h-16 w-16" />
          </button>
        </div>
      </div>
    </main>
  );
};
