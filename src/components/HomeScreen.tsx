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

const CAT_BG_CLASS: Record<string, string> = {
  animals: 'cat-bg-animals',
  vehicles: 'cat-bg-vehicles',
  home_nature: 'cat-bg-home_nature',
};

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
                className={`flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border-[3px] border-white shadow-sm sm:h-14 sm:w-14 ${
                  cat.icon.endsWith('.webp') ? 'p-0' : 'p-1'
                } ${CAT_BG_CLASS[cat.id] ?? 'cat-bg-default'}`}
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
              className={`toy-card anim-card-enter flex aspect-square min-h-[100px] w-full items-center justify-center overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] ${
                cat.icon.endsWith('.webp') ? 'p-0' : 'p-3 sm:p-5'
              } ${CAT_BG_CLASS[cat.id] ?? 'cat-bg-default'}`}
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
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            data-testid="btn-soundboard"
            aria-label={language === 'id' ? 'Papan Suara Bebas' : 'Free Soundboard'}
            onClick={onOpenSoundboard}
            className="toy-pill-nav flex items-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold text-[#4A2E1B] sm:text-base"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6 text-sky-500" fill="currentColor" aria-hidden="true">
              <path d="M9 17.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm11-2a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM9 15V5l11-2v10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
            <span>{language === 'id' ? 'Suara Bebas' : 'Explore'}</span>
          </button>

          <button
            type="button"
            data-testid="btn-sequence-mode"
            aria-label={language === 'id' ? 'Tebak Urutan 2 Suara' : 'Two-Sound Sequence'}
            onClick={onOpenSequenceMode}
            className="toy-pill-nav flex items-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold text-[#4A2E1B] sm:text-base"
          >
            <span className="text-base font-extrabold text-emerald-600" aria-hidden="true">1→2</span>
            <span>{language === 'id' ? 'Urutan' : 'Sequence'}</span>
          </button>

          <button
            type="button"
            data-testid="btn-sticker-book"
            aria-label={language === 'id' ? 'Buku Stiker' : 'Sticker Book'}
            onClick={onOpenStickerBook}
            className="toy-pill-nav flex items-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold text-[#4A2E1B] sm:text-base"
          >
            <span className="text-lg text-amber-500" aria-hidden="true">★</span>
            <span>{stickerCount}/{totalStickers}</span>
          </button>
        </div>
      </section>

      <div className="h-2 sm:h-4" aria-hidden="true" />
    </main>
  );
};
