import React from 'react';
import type { Category, Language } from '../core/catalogSchema.ts';
import type { CategorySelection } from '../core/roundGenerator.ts';
import { getCategoryBgClass } from '../config/categoryTheme.ts';
import { PlayIcon, SoundBuddyMascot } from './Icons.tsx';
import { ParentGateButton } from './ParentGateButton.tsx';
import { StorybookBackdrop } from './StorybookBackdrop.tsx';

interface HomeScreenProps {
  categories: readonly Category[];
  language: Language;
  updateAvailable: boolean;
  stickerCount: number;
  totalStickers: number;
  onApplyUpdate: () => void;
  onSelectCategory: (categoryId: CategorySelection) => void;
  onOpenSoundboard: () => void;
  onOpenSequenceMode: () => void;
  onOpenStickerBook: () => void;
  onParentGateStart: () => void;
  onParentGateCancel: () => void;
  onParentGateComplete: () => void;
  onUserUnlock: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  categories,
  language,
  updateAvailable,
  stickerCount,
  totalStickers,
  onApplyUpdate,
  onSelectCategory,
  onOpenSoundboard,
  onOpenSequenceMode,
  onOpenStickerBook,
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
      className="game-surface safe-screen relative flex min-h-dvh w-full flex-col items-center justify-between sm:px-6 sm:pb-12 sm:pt-4"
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
      <section className="relative z-10 flex w-full max-w-4xl flex-1 flex-col items-center justify-center gap-3 pb-3 sm:gap-5 sm:pb-6 landscape:gap-4 landscape:pb-2">
        {/* Playful brand mascot + emblem */}
        <div className="flex flex-col items-center">
          <SoundBuddyMascot className="anim-mascot-bob h-20 w-24 drop-shadow-[0_10px_14px_rgba(74,46,27,0.18)] sm:h-36 sm:w-40 landscape:h-24 landscape:w-28" />
          <div className="mt-1 inline-flex items-center gap-1 rounded-full border-4 border-white bg-[#FFFDF8]/90 px-4 py-0.5 shadow-[0_5px_0_rgba(214,195,173,0.65)] sm:px-5 sm:py-1">
            <span className="text-xl font-extrabold tracking-tight text-[#EA580C] sm:text-3xl">
              Bunyi
            </span>
            <span className="text-xl font-extrabold tracking-tight text-[#0284C7] sm:text-3xl">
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
          className="toy-btn-hero flex min-h-[76px] max-w-full items-center justify-center gap-3 rounded-full px-6 py-3 sm:min-h-[118px] sm:gap-5 sm:px-12 sm:py-4"
        >
          <PlayIcon className="h-11 w-11 translate-x-0.5 sm:h-16 sm:w-16" />
          <span className="flex -space-x-2.5 sm:-space-x-3" aria-hidden="true">
            {categories.slice(0, 6).map((cat) => (
              <span
                key={cat.id}
                className={`flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border-[2.5px] border-white shadow-sm sm:h-12 sm:w-12 sm:border-[3px] ${
                  cat.icon.endsWith('.webp') ? 'p-0' : 'p-1'
                } ${getCategoryBgClass(cat.id)}`}
              >
                <img
                  src={cat.icon}
                  alt=""
                  className={`h-full w-full ${cat.icon.endsWith('.webp') ? 'object-cover' : 'object-contain'}`}
                  draggable={false}
                />
              </span>
            ))}
          </span>
        </button>

        {/* Tactile Die-Cut Category Cards (3x2 grid for 6 categories) */}
        <div className="mt-1 grid w-full max-w-2xl grid-cols-3 gap-2.5 sm:mt-2 sm:gap-6">
          {categories.map((cat, idx) => (
            <button
              key={cat.id}
              type="button"
              data-testid={`btn-category-${cat.id}`}
              aria-label={cat.label[language]}
              onClick={() => onSelectCategory(cat.id)}
              style={{ animationDelay: `${idx * 60}ms` }}
              className={`toy-card anim-card-enter flex aspect-square w-full items-center justify-center overflow-hidden rounded-[1.35rem] sm:min-h-[96px] sm:rounded-[2.25rem] ${
                cat.icon.endsWith('.webp') ? 'p-0' : 'p-2.5 sm:p-5'
              } ${getCategoryBgClass(cat.id)}`}
            >
              <img
                src={cat.icon}
                alt=""
                draggable={false}
                className={`h-full w-full ${
                  cat.icon.endsWith('.webp')
                    ? 'object-cover'
                    : 'object-contain drop-shadow-[0_6px_8px_rgba(74,46,27,0.14)]'
                }`}
              />
            </button>
          ))}
        </div>

        {/* Secondary Mode Pills: Soundboard, Sequence Mode & Sticker Book */}
        <div className="mt-1 flex flex-wrap items-center justify-center gap-2 sm:mt-2 sm:gap-4">
          <button
            type="button"
            data-testid="btn-soundboard"
            aria-label={language === 'id' ? 'Papan Suara Bebas' : 'Free Soundboard'}
            onClick={onOpenSoundboard}
            className="toy-pill-nav flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-extrabold text-[#4A2E1B] sm:gap-2 sm:px-5 sm:py-3 sm:text-base"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-sky-500 sm:h-6 sm:w-6" fill="currentColor" aria-hidden="true">
              <path d="M9 17.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm11-2a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM9 15V5l11-2v10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
            <span>{language === 'id' ? 'Suara Bebas' : 'Explore'}</span>
          </button>

          <button
            type="button"
            data-testid="btn-sequence-mode"
            aria-label={language === 'id' ? 'Tebak Urutan 2 Suara' : 'Two-Sound Sequence'}
            onClick={onOpenSequenceMode}
            className="toy-pill-nav flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-extrabold text-[#4A2E1B] sm:gap-2 sm:px-5 sm:py-3 sm:text-base"
          >
            <span className="text-sm font-extrabold text-emerald-600 sm:text-base" aria-hidden="true">1→2</span>
            <span>{language === 'id' ? 'Urutan' : 'Sequence'}</span>
          </button>

          <button
            type="button"
            data-testid="btn-sticker-book"
            aria-label={language === 'id' ? 'Buku Stiker' : 'Sticker Book'}
            onClick={onOpenStickerBook}
            className="toy-pill-nav flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-extrabold text-[#4A2E1B] sm:gap-2 sm:px-5 sm:py-3 sm:text-base"
          >
            <span className="text-base text-amber-500 sm:text-lg" aria-hidden="true">★</span>
            <span>{stickerCount}/{totalStickers}</span>
          </button>
        </div>
      </section>

      <div className="h-2 sm:h-4" aria-hidden="true" />
    </main>
  );
};
