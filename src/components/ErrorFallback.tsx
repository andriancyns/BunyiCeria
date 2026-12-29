import React from 'react';
import { FallbackItemIcon, ReplayIcon } from './Icons.tsx';

interface ErrorFallbackProps {
  onRetry: () => void;
}

export const ErrorFallback: React.FC<ErrorFallbackProps> = ({ onRetry }) => (
  <main
    data-testid="screen-error"
    className="game-surface flex min-h-dvh w-full flex-col items-center justify-center gap-8 px-6"
  >
    <FallbackItemIcon accentColor="#F97316" className="h-32 w-32" />
    <button
      type="button"
      data-testid="btn-retry-load"
      aria-label="Coba lagi"
      onClick={onRetry}
      className="flex h-28 w-28 items-center justify-center rounded-[2rem] border-4 border-slate-800 bg-amber-400 shadow-[0_8px_0_#B45309] transition-transform hover:scale-105 active:translate-y-1.5"
    >
      <ReplayIcon className="h-16 w-16" />
    </button>
  </main>
);
