import React from 'react';
import { FallbackItemIcon, ReplayIcon } from './Icons.tsx';
import { StorybookBackdrop } from './StorybookBackdrop.tsx';

interface ErrorFallbackProps {
  onRetry: () => void;
}

export const ErrorFallback: React.FC<ErrorFallbackProps> = ({ onRetry }) => (
  <main
    data-testid="screen-error"
    className="game-surface relative flex min-h-dvh w-full flex-col items-center justify-center gap-8 px-6"
  >
    <StorybookBackdrop variant="play" />
    <div className="relative z-10 flex flex-col items-center gap-8">
      <FallbackItemIcon accentColor="#F97316" className="h-32 w-32 drop-shadow-md" />
      <button
        type="button"
        data-testid="btn-retry-load"
        aria-label="Coba lagi"
        onClick={onRetry}
        className="toy-btn-hero flex h-28 w-28 items-center justify-center rounded-[2.25rem]"
      >
        <ReplayIcon className="h-16 w-16" />
      </button>
    </div>
  </main>
);
