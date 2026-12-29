import React from 'react';
import { SoundBuddyMascot } from './Icons.tsx';
import { StorybookBackdrop } from './StorybookBackdrop.tsx';

export const LoadingScreen: React.FC = () => (
  <main
    data-testid="screen-loading"
    className="game-surface relative flex min-h-dvh w-full flex-col items-center justify-center gap-6 px-6"
  >
    <StorybookBackdrop variant="home" />
    <div className="relative z-10 flex flex-col items-center gap-5">
      <SoundBuddyMascot className="anim-mascot-bob h-32 w-36 drop-shadow-[0_12px_18px_rgba(74,46,27,0.18)]" />
      <div className="h-5 w-60 overflow-hidden rounded-full border-4 border-white bg-white/80 shadow-[0_6px_0_rgba(214,195,173,0.7)]">
        <div
          className="anim-progress-shimmer h-full w-full rounded-full"
          style={{
            backgroundImage: 'linear-gradient(90deg, #F59E0B, #FDE047, #38BDF8, #34D399, #F59E0B)',
          }}
        />
      </div>
    </div>
  </main>
);
