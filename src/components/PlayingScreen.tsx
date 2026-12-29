import React, { useMemo, useRef, useState } from 'react';
import { GAME_CONFIG } from '../config/constants.ts';
import { getCategoryBgClass } from '../config/categoryTheme.ts';
import type { Catalog, Language } from '../core/catalogSchema.ts';
import type { RoundQuestion } from '../core/roundGenerator.ts';
import type { ScreenState } from '../core/gameMachine.ts';
import { createDebounceGate, createPointerGuard } from '../services/inputGuard.ts';
import {
  CheckBadgeIcon,
  FallbackItemIcon,
  HomeIcon,
  SparkleBurst,
  SpeakerIcon,
  StarIcon,
} from './Icons.tsx';
import { StorybookBackdrop } from './StorybookBackdrop.tsx';

interface PlayingScreenProps {
  catalog: Catalog;
  question: RoundQuestion;
  screen: ScreenState;
  completedStars: number;
  lastWrongCardId: string | null;
  language: Language;
  onHome: () => void;
  onReplaySpeaker: () => void;
  onTapCard: (cardId: string) => void;
}

export const PlayingScreen: React.FC<PlayingScreenProps> = ({
  catalog,
  question,
  screen,
  completedStars,
  lastWrongCardId,
  language,
  onHome,
  onReplaySpeaker,
  onTapCard,
}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const pointerGuardRef = useRef(createPointerGuard());
  const speakerDebounceRef = useRef(createDebounceGate(GAME_CONFIG.SPEAKER_DEBOUNCE_MS));

  const itemMap = useMemo(
    () => new Map(catalog.items.map((item) => [item.id, item])),
    [catalog.items],
  );
  const categoryMap = useMemo(
    () => new Map(catalog.categories.map((cat) => [cat.id, cat])),
    [catalog.categories],
  );

  const isPlayingAudio = screen === 'PlayingIntro';
  const isWaiting = screen === 'WaitingTap';
  const isCelebrating = screen === 'CorrectCelebration';
  const inputLocked = isCelebrating || screen === 'WrongFeedback';

  const handleSpeakerClick = () => {
    if (!speakerDebounceRef.current.tryPass()) return;
    onReplaySpeaker();
  };

  const handleCardPointerDown = (e: React.PointerEvent<HTMLButtonElement>, cardId: string) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if (!pointerGuardRef.current.claim(e.pointerId)) return;
    if (inputLocked || question.dimmedCardIds.includes(cardId)) return;
  };

  const handleCardPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    pointerGuardRef.current.release(e.pointerId);
  };

  const gridClass = question.optionIds.length === 3 ? 'cards-grid-3' : 'cards-grid-2';

  return (
    <main className="game-surface safe-screen relative flex min-h-dvh w-full flex-col items-center sm:px-6 sm:pb-10 sm:pt-4">
      <StorybookBackdrop variant="play" />

      {/* Header: Home pill, sculpted Star Tray, balanced spacer */}
      <header className="relative z-10 flex w-full max-w-5xl items-center justify-between gap-2">
        <button
          type="button"
          data-testid="btn-home"
          aria-label={language === 'id' ? 'Kembali ke Beranda' : 'Back to Home'}
          onClick={onHome}
          className="toy-pill-nav flex h-16 w-16 shrink-0 items-center justify-center rounded-[1.5rem] sm:h-24 sm:w-24 sm:rounded-[2rem]"
        >
          <HomeIcon className="h-9 w-9 sm:h-12 sm:w-12" />
        </button>

        <div
          data-testid="progress-stars"
          aria-label={`${completedStars} / ${GAME_CONFIG.ROUND_LENGTH}`}
          className="star-tray flex items-center justify-center gap-1 rounded-full px-3 py-2 sm:gap-2.5 sm:px-6 sm:py-2.5"
        >
          {Array.from({ length: GAME_CONFIG.ROUND_LENGTH }, (_, idx) => (
            <StarIcon
              key={idx}
              filled={idx < completedStars}
              className="h-6 w-6 sm:h-10 sm:w-10"
            />
          ))}
        </div>

        <div className="hidden h-24 w-24 shrink-0 sm:block" aria-hidden="true" />
      </header>

      {/* Big Living Speaker Orb with sound ripple rings */}
      <section className="relative z-10 flex w-full flex-col items-center justify-center py-2.5 sm:py-5 landscape:py-2">
        <div className="relative flex items-center justify-center">
          {(isPlayingAudio || isWaiting) && (
            <>
              <span
                className={`pointer-events-none absolute h-24 w-24 rounded-full border-4 sm:h-32 sm:w-32 ${
                  isPlayingAudio
                    ? 'anim-ripple border-amber-400/70'
                    : 'anim-ripple border-amber-300/45'
                }`}
                aria-hidden="true"
              />
              {isPlayingAudio && (
                <span
                  className="anim-ripple pointer-events-none absolute h-24 w-24 rounded-full border-4 border-orange-300/60 sm:h-32 sm:w-32"
                  style={{ animationDelay: '0.55s' }}
                  aria-hidden="true"
                />
              )}
            </>
          )}

          <button
            type="button"
            data-testid="btn-speaker"
            aria-label={language === 'id' ? 'Putar ulang suara' : 'Replay sound'}
            onClick={handleSpeakerClick}
            className={`toy-speaker relative z-10 flex h-24 w-24 items-center justify-center rounded-full sm:h-32 sm:w-32 ${
              isWaiting ? 'anim-speaker-breathe' : ''
            }`}
          >
            <SpeakerIcon className="h-14 w-14 translate-x-0.5 sm:h-20 sm:w-20" playing={isPlayingAudio} />
          </button>
        </div>
      </section>

      {/* Die-Cut Illustrated Answer Cards */}
      <section className="relative z-10 flex w-full flex-1 flex-col items-center justify-center pb-4">
        <div className={gridClass}>
          {question.optionIds.map((itemId, idx) => {
            const item = itemMap.get(itemId);
            if (!item) return null;
            const category = categoryMap.get(item.categoryId);
            const isDimmed = question.dimmedCardIds.includes(itemId);
            const isCorrect = isCelebrating && itemId === question.targetId;
            const isWiggling = screen === 'WrongFeedback' && lastWrongCardId === itemId;

            const dataState: 'active' | 'dimmed' | 'correct' | 'wrong' = isCorrect
              ? 'correct'
              : isDimmed
                ? 'dimmed'
                : isWiggling
                  ? 'wrong'
                  : 'active';

            const disabled = isDimmed || inputLocked;
            const bgClass = getCategoryBgClass(item.categoryId);

            const stateClass = isCorrect
              ? 'toy-card-correct anim-bounce-celebrate z-10 bg-gradient-to-b from-emerald-50 to-emerald-100'
              : isDimmed
                ? 'toy-card-dimmed'
                : isWiggling
                  ? 'toy-card-wrong anim-wiggle'
                  : 'toy-card';

            return (
              <button
                key={`${question.index}-${itemId}`}
                type="button"
                data-testid={`card-option-${itemId}`}
                data-state={dataState}
                disabled={disabled}
                aria-disabled={disabled}
                aria-label={item.label[language]}
                onPointerDown={(e) => handleCardPointerDown(e, itemId)}
                onPointerUp={handleCardPointerUp}
                onPointerCancel={handleCardPointerUp}
                onPointerLeave={handleCardPointerUp}
                onClick={() => {
                  if (disabled) return;
                  onTapCard(itemId);
                }}
                style={{
                  opacity: isDimmed ? GAME_CONFIG.DIMMED_OPACITY : 1,
                  transform: isDimmed ? `scale(${GAME_CONFIG.DIMMED_SCALE})` : undefined,
                  animationDelay: !isCorrect && !isWiggling ? `${idx * 65}ms` : undefined,
                }}
                className={`relative flex aspect-square w-full flex-col items-center justify-center overflow-hidden rounded-[1.5rem] sm:rounded-[2.25rem] ${
                  item.image.endsWith('.webp') ? 'p-0' : 'p-3 sm:p-6'
                } ${bgClass} ${stateClass} ${
                  !isCorrect && !isWiggling && !isDimmed ? 'anim-card-enter' : ''
                } ${disabled ? 'cursor-default' : 'cursor-pointer'}`}
              >
                {/* Soft inner halo behind SVG illustration */}
                {!item.image.endsWith('.webp') && (
                  <span
                    className="pointer-events-none absolute inset-4 rounded-full bg-white/45 blur-xl"
                    aria-hidden="true"
                  />
                )}

                {isCorrect && <SparkleBurst />}
                {isCorrect && (
                  <span className="absolute right-2.5 top-2.5 z-20 drop-shadow-md sm:right-3.5 sm:top-3.5">
                    <CheckBadgeIcon className="h-8 w-8 sm:h-11 sm:w-11" />
                  </span>
                )}

                {failedImages[item.image] ? (
                  <FallbackItemIcon
                    accentColor={category?.accentColor}
                    className="relative z-10 h-3/4 w-3/4"
                  />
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
                        ? 'relative z-10 h-full w-full object-cover'
                        : `relative z-10 w-full object-contain drop-shadow-[0_10px_14px_rgba(74,46,27,0.16)] ${
                            isCorrect ? 'max-h-[76%]' : 'max-h-[88%]'
                          }`
                    }
                  />
                )}

                {isCorrect && (
                  <span
                    data-testid="correct-card-label"
                    className={`${
                      item.image.endsWith('.webp') ? 'absolute bottom-2 sm:bottom-3.5' : 'relative mt-2'
                    } z-20 max-w-[calc(100%-1rem)] truncate rounded-full border-2 border-emerald-200 bg-white/95 px-2.5 py-0.5 text-xs font-extrabold text-emerald-900 shadow-sm sm:px-4 sm:text-lg`}
                  >
                    {item.label[language]}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
};
