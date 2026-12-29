import React from 'react';
import type { Category, Language } from '../core/catalogSchema.ts';
import type { CategorySelection } from '../core/roundGenerator.ts';
import { PlayIcon } from './Icons.tsx';
import { ParentGateButton } from './ParentGateButton.tsx';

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
      className="game-surface relative flex min-h-dvh w-full flex-col items-center justify-between px-4 py-3 sm:px-6 sm:py-5"
      onPointerDown={onUserUnlock}
    >
      {/* Top corner bar */}
      <header className="flex w-full max-w-5xl items-center justify-between">
        <div className="flex items-center gap-3 pl-2">
          <img
            src="/icons/icon-192.png"
            alt=""
            className="h-12 w-12 rounded-2xl border-2 border-amber-300 shadow-sm"
            draggable={false}
          />
          {updateAvailable && (
            <button
              type="button"
              onClick={onApplyUpdate}
              aria-label={language === 'id' ? 'Perbarui aplikasi' : 'Update app'}
              className="rounded-full border-2 border-sky-600 bg-sky-100 px-3 py-1.5 text-sm font-extrabold text-sky-900 shadow-sm transition active:scale-95"
            >
              {language === 'id' ? 'Update' : 'Update'}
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

      {/* Main child-friendly controls */}
      <section className="flex w-full max-w-4xl flex-1 flex-col items-center justify-center gap-6 py-4 landscape:gap-5">
        <button
          type="button"
          data-testid="btn-play-mix"
          aria-label={playLabel}
          onClick={() => onSelectCategory('mix')}
          className="group flex min-h-[120px] min-w-[200px] items-center justify-center gap-4 rounded-[2rem] border-4 border-slate-800 bg-amber-400 px-10 py-6 text-slate-900 shadow-[0_10px_0_#B45309] transition-transform hover:scale-[1.03] active:translate-y-1.5 active:shadow-[0_4px_0_#B45309]"
        >
          <PlayIcon className="h-16 w-16 text-white drop-shadow-sm transition-transform group-hover:scale-105" />
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-4 w-4 rounded-full bg-white/90" />
            <span className="h-4 w-4 rounded-full bg-amber-100" />
            <span className="h-4 w-4 rounded-full bg-white/90" />
          </span>
        </button>

        <div className="grid w-full max-w-3xl grid-cols-3 gap-3 sm:gap-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              data-testid={`btn-category-${cat.id}`}
              aria-label={cat.label[language]}
              onClick={() => onSelectCategory(cat.id)}
              style={{
                borderColor: '#1E293B',
                boxShadow: `0 8px 0 ${cat.accentColor}`,
              }}
              className="flex aspect-square min-h-[100px] w-full flex-col items-center justify-center rounded-3xl border-4 bg-white p-3 transition-transform hover:scale-[1.03] active:translate-y-1 sm:p-5"
            >
              <img
                src={cat.icon}
                alt=""
                draggable={false}
                className="h-4/5 w-4/5 object-contain"
              />
            </button>
          ))}
        </div>
      </section>

      <div className="h-2" aria-hidden="true" />
    </main>
  );
};
