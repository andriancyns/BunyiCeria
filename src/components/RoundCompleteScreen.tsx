import React from 'react';
import { GAME_CONFIG } from '../config/constants.ts';
import type { Language } from '../core/catalogSchema.ts';
import { ConfettiLayer, HomeIcon, ReplayIcon, StarIcon } from './Icons.tsx';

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
  return (
    <main
      data-testid="screen-round-complete"
      className="game-surface relative flex min-h-dvh w-full flex-col items-center justify-center gap-10 px-6 py-8"
    >
      <ConfettiLayer />

      <div className="relative z-10 flex flex-col items-center gap-8 rounded-[2.5rem] border-4 border-amber-300 bg-white/90 px-8 py-10 shadow-xl">
        <div className="flex items-center gap-2 sm:gap-4" aria-label="5 / 5">
          {Array.from({ length: GAME_CONFIG.ROUND_LENGTH }, (_, idx) => (
            <StarIcon
              key={idx}
              filled
              className="h-12 w-12 sm:h-16 sm:w-16"
            />
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6">
          <button
            type="button"
            data-testid="btn-play-again"
            aria-label={language === 'id' ? 'Main Lagi' : 'Play Again'}
            onClick={onPlayAgain}
            className="flex h-28 w-28 items-center justify-center rounded-[2rem] border-4 border-slate-800 bg-emerald-400 shadow-[0_9px_0_#047857] transition-transform hover:scale-105 active:translate-y-1.5 sm:h-32 sm:w-32"
          >
            <ReplayIcon className="h-16 w-16" />
          </button>

          <button
            type="button"
            data-testid="btn-back-home"
            aria-label={language === 'id' ? 'Beranda' : 'Home'}
            onClick={onBackHome}
            className="flex h-28 w-28 items-center justify-center rounded-[2rem] border-4 border-slate-800 bg-amber-300 shadow-[0_9px_0_#B45309] transition-transform hover:scale-105 active:translate-y-1.5 sm:h-32 sm:w-32"
          >
            <HomeIcon className="h-16 w-16" />
          </button>
        </div>
      </div>
    </main>
  );
};
