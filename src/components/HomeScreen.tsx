import React from 'react';
import type { Category, Language } from '../core/catalogSchema.ts';
import type { CategorySelection } from '../core/roundGenerator.ts';
import { PlayIcon, SoundBuddyMascot } from './Icons.tsx';
import { ParentGateButton } from './ParentGateButton.tsx';
import { StorybookBackdrop } from './StorybookBackdrop.tsx';

interface HomeScreenProps {
  categories: readonly Category[];
  language: Language;
  updateAvailable: boolean;
  onApplyUpdate: () => void;
  onSelectCategory: (categoryId: CategorySelection) => void;
  onParentGateStart: () => void;
  onParentGateCancel: () => void;
  onParentGateComplete: () => void;
  onUserUnlock: () => void;
}

const CAT_BG_CLASS: Record<string, string> = {
  animals: 'cat-bg-animals',
  vehicles: 'cat-bg-vehicles',
  home_nature: 'cat-bg-home_nature',
};

export const HomeScreen: React.FC<HomeScreenProps> = ({
  categories,
  language,
  updateAvailable,
  onApplyUpdate,
  onSelectCategory,
  onParentGateStart,
  onParentGateCancel,
  onParentGateComplete,
  onUserUnlock,
}) => {
  const playLabel = language === 'id' ? 'Main Campur Semua' : 'Play All Mixed';
  const parentGateLabel =
    language === 'id'
      ? 'Tahan 3 detik untuk membuka Area Orang Tua'
      : 'Hold 3 seconds to open Parent Area';

  return (
    <main
      className="game-surface relative flex min-h-dvh w-full flex-col items-center justify-between px-4 pb-8 pt-2 sm:px-6 sm:pb-12 sm:pt-4"
      onPointerDown={onUserUnlock}
    >
      <StorybookBackdrop variant="home" />

      {/* Top corner bar */}
      <header className="relative z-10 flex w-full max-w-5xl items-center justify-between">
        <div className="flex h-12 items-center gap-3 pl-2">
          {updateAvailable && (
            <button
              type="button"
              onClick={onApplyUpdate}
              aria-label={language === 'id' ? 'Perbarui aplikasi' : 'Update app'}
              className="rounded-full border-2 border-white bg-sky-500 px-3.5 py-1.5 text-sm font-extrabold text-white shadow-[0_4px_0_#0369A1] transition active:translate-y-0.5"
            >
              Update
            </button>
          )}
        </div>

        <ParentGateButton
          ariaLabel={parentGateLabel}
          onGateStart={onParentGateStart}
          onGateCancel={onParentGateCancel}
          onGateComplete={onParentGateComplete}
        />
      </header>

      {/* Center hero stage grounded above rolling hills */}
      <section className="relative z-10 flex w-full max-w-4xl flex-1 flex-col items-center justify-center gap-5 pb-6 landscape:gap-4 landscape:pb-2">
        {/* Playful brand mascot + emblem */}
        <div className="flex flex-col items-center">
          <SoundBuddyMascot className="anim-mascot-bob h-28 w-32 drop-shadow-[0_10px_14px_rgba(74,46,27,0.18)] sm:h-36 sm:w-40 landscape:h-24 landscape:w-28" />
          <div className="mt-1 inline-flex items-center gap-1 rounded-full border-4 border-white bg-[#FFFDF8]/90 px-5 py-1 shadow-[0_5px_0_rgba(214,195,173,0.65)]">
            <span className="text-2xl font-extrabold tracking-tight text-[#EA580C] sm:text-3xl">
              Bunyi
            </span>
            <span className="text-2xl font-extrabold tracking-tight text-[#0284C7] sm:text-3xl">
              Ceria
            </span>
          </div>
        </div>

        {/* Hero Play Mix Button with overlapping mini category avatars */}
        <button
          type="button"
          data-testid="btn-play-mix"
          aria-label={playLabel}
          onClick={() => onSelectCategory('mix')}
          className="toy-btn-hero flex min-h-[108px] items-center justify-center gap-5 rounded-full px-10 py-4 sm:min-h-[118px] sm:px-12"
        >
          <PlayIcon className="h-14 w-14 translate-x-0.5 sm:h-16 sm:w-16" />
          <span className="flex -space-x-3" aria-hidden="true">
            {categories.map((cat) => (
              <span
                key={cat.id}
                className={`flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-white p-1 shadow-sm sm:h-14 sm:w-14 ${
                  CAT_BG_CLASS[cat.id] ?? 'cat-bg-default'
                }`}
              >
                <img src={cat.icon} alt="" className="h-full w-full object-contain" draggable={false} />
              </span>
            ))}
          </span>
        </button>

        {/* 3 Tactile Die-Cut Category Cards */}
        <div className="mt-2 grid w-full max-w-2xl grid-cols-3 gap-4 sm:gap-7">
          {categories.map((cat, idx) => (
            <button
              key={cat.id}
              type="button"
              data-testid={`btn-category-${cat.id}`}
              aria-label={cat.label[language]}
              onClick={() => onSelectCategory(cat.id)}
              style={{ animationDelay: `${idx * 70}ms` }}
              className={`toy-card anim-card-enter flex aspect-square min-h-[100px] w-full items-center justify-center rounded-[2rem] p-3 sm:rounded-[2.5rem] sm:p-5 ${
                CAT_BG_CLASS[cat.id] ?? 'cat-bg-default'
              }`}
            >
              <img
                src={cat.icon}
                alt=""
                draggable={false}
                className="h-full w-full object-contain drop-shadow-[0_6px_8px_rgba(74,46,27,0.14)]"
              />
            </button>
          ))}
        </div>
      </section>

      <div className="h-2 sm:h-4" aria-hidden="true" />
    </main>
  );
};
