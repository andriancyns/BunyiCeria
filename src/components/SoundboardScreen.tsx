import React, { useRef, useState } from 'react';
import { pickItemSfx, type AudioClip, type Catalog, type Language } from '../core/catalogSchema.ts';
import { getCategoryBgClass } from '../config/categoryTheme.ts';
import { audioController } from '../services/audioController.ts';
import { FallbackItemIcon, HomeIcon } from './Icons.tsx';
import { StorybookBackdrop } from './StorybookBackdrop.tsx';

interface SoundboardScreenProps {
  catalog: Catalog;
  language: Language;
  voEnabled: boolean;
  onBackHome: () => void;
}

export const SoundboardScreen: React.FC<SoundboardScreenProps> = ({
  catalog,
  language,
  voEnabled,
  onBackHome,
}) => {
  const [filterCat, setFilterCat] = useState<string>('all');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const seqRef = useRef<number>(0);

  const items =
    filterCat === 'all'
      ? catalog.items
      : catalog.items.filter((i) => i.categoryId === filterCat);

  const handleTapItem = (itemId: string) => {
    const item = catalog.items.find((i) => i.id === itemId);
    if (!item) return;
    audioController.unlock();
    const seq = audioController.nextSeqId();
    seqRef.current = seq;
    setActiveId(itemId);

    const clips: AudioClip[] = [pickItemSfx(item)];
    if (voEnabled) clips.push(item.vo[language]);

    void audioController.playSequence(clips, seq).then(() => {
      if (seqRef.current === seq) setActiveId(null);
    });
  };

  const handleHome = () => {
    seqRef.current = audioController.nextSeqId();
    onBackHome();
  };

  return (
    <main
      data-testid="screen-soundboard"
      className="game-surface safe-screen relative flex min-h-dvh w-full flex-col items-center sm:px-6 sm:pb-10 sm:pt-3"
    >
      <StorybookBackdrop variant="play" />

      <header className="relative z-10 mb-4 flex w-full max-w-5xl items-center justify-between gap-2.5 sm:mb-5 sm:gap-3">
        <button
          type="button"
          data-testid="btn-soundboard-home"
          aria-label={language === 'id' ? 'Kembali ke Beranda' : 'Back to Home'}
          onClick={handleHome}
          className="toy-pill-nav flex h-16 w-16 shrink-0 items-center justify-center rounded-[1.5rem] sm:h-24 sm:w-24 sm:rounded-[1.75rem]"
        >
          <HomeIcon className="h-9 w-9 sm:h-12 sm:w-12" />
        </button>

        {/* Scrollable category icon filter pills */}
        <div className="star-tray flex min-w-0 max-w-full flex-1 items-center gap-1 overflow-x-auto rounded-full p-1.5 sm:flex-none sm:gap-2 sm:p-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button
            type="button"
            aria-label={language === 'id' ? 'Semua' : 'All'}
            aria-pressed={filterCat === 'all'}
            onClick={() => setFilterCat('all')}
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 text-lg font-extrabold transition sm:h-13 sm:w-13 ${
              filterCat === 'all'
                ? 'border-amber-500 bg-amber-100 text-[#92400E] shadow-xs'
                : 'border-transparent bg-transparent text-[#7C5840]'
            }`}
          >
            ★
          </button>
          {catalog.categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-label={cat.label[language]}
              aria-pressed={filterCat === cat.id}
              onClick={() => setFilterCat(cat.id)}
              className={`flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 transition sm:h-13 sm:w-13 ${
                cat.icon.endsWith('.webp') ? 'p-0' : 'p-1.5'
              } ${
                filterCat === cat.id
                  ? 'border-sky-500 bg-white shadow-xs scale-105'
                  : 'border-transparent opacity-75 hover:opacity-100'
              }`}
            >
              <img
                src={cat.icon}
                alt=""
                className={`h-full w-full ${cat.icon.endsWith('.webp') ? 'object-cover' : 'object-contain'}`}
                draggable={false}
              />
            </button>
          ))}
        </div>
      </header>

      <section className="relative z-10 grid w-full max-w-5xl grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6">
        {items.map((item) => {
          const isActive = activeId === item.id;
          const bgClass = getCategoryBgClass(item.categoryId);
          return (
            <button
              key={item.id}
              type="button"
              data-testid={`soundboard-item-${item.id}`}
              aria-label={item.label[language]}
              onClick={() => handleTapItem(item.id)}
              className={`relative flex aspect-square flex-col items-center justify-center overflow-hidden rounded-[1.35rem] sm:rounded-[2rem] ${
                item.image.endsWith('.webp') ? 'p-0' : 'p-2.5 sm:p-4'
              } ${bgClass} ${
                isActive ? 'toy-card-correct anim-bounce-celebrate z-10' : 'toy-card'
              }`}
            >
              {failedImages[item.image] ? (
                <FallbackItemIcon className="h-4/5 w-4/5" />
              ) : (
                <img
                  src={item.image}
                  alt=""
                  draggable={false}
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [item.image]: true }))
                  }
                  className={
                    item.image.endsWith('.webp')
                      ? 'h-full w-full object-cover'
                      : 'h-4/5 w-4/5 object-contain drop-shadow-[0_6px_8px_rgba(74,46,27,0.14)]'
                  }
                />
              )}
              {isActive && (
                <span
                  data-testid="soundboard-ripple"
                  className="anim-ripple pointer-events-none absolute inset-2 rounded-[1.5rem] border-4 border-emerald-400/80"
                  aria-hidden="true"
                />
              )}
              {isActive && (
                <span className="absolute bottom-1.5 max-w-[calc(100%-0.5rem)] truncate rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-extrabold text-emerald-900 shadow-xs sm:bottom-2 sm:px-2.5 sm:text-xs">
                  {item.label[language]}
                </span>
              )}
            </button>
          );
        })}
      </section>
    </main>
  );
};
