import React from 'react';
import { StarIcon } from './Icons.tsx';

export const LoadingScreen: React.FC = () => (
  <main
    data-testid="screen-loading"
    className="game-surface flex min-h-dvh w-full flex-col items-center justify-center gap-6 px-6"
  >
    <div className="flex items-center gap-3">
      <StarIcon filled className="h-12 w-12" />
      <img
        src="/icons/icon-192.png"
        alt="BunyiCeria"
        className="h-24 w-24 rounded-3xl border-4 border-slate-800 shadow-lg"
      />
      <StarIcon filled className="h-12 w-12" />
    </div>
    <div className="h-5 w-56 overflow-hidden rounded-full border-4 border-slate-800 bg-white">
      <div
        className="anim-progress-shimmer h-full w-full rounded-full"
        style={{
          backgroundImage: 'linear-gradient(90deg, #F59E0B, #FDE047, #38BDF8, #F59E0B)',
        }}
      />
    </div>
  </main>
);
