import React, { useMemo, useRef, useState } from 'react';
import { GAME_CONFIG } from '../config/constants.ts';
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
    // Trigger immediately on pointerdown isn't ideal for keyboard, keep click handler unified
    void cardId;
  };

  const handleCardPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    pointerGuardRef.current.release(e.pointerId);
  };

  const handleCardPointerLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    pointerGuardRef.current.release(e.pointerId);
  };

  const gridClass = question.optionIds.length === 3 ? 'cards-grid-3' : 'cards-grid-2';

  return (
    <main className="game-surface relative flex min-h-dvh w-full flex-col items-center px-3 py-2 sm:px-6 sm:py-4">
      {/* Header: Home, 5 Progress Stars, Spacer */}
      <header className="flex w-full max-w-5xl items-center justify-between gap-2">
        <button
          type="button"
          data-testid="btn-home"
          aria-label={language === 'id' ? 'Kembali ke Beranda' : 'Back to Home'}
          onClick={onHome}
          className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl border-4 border-slate-800 bg-white shadow-[0_6px_0_#CBD5E1] transition-transform active:translate-y-1 active:shadow-[0_2px_0_#CBD5E1]"
        >
          <HomeIcon className="h-12 w-12" />
        </button>

        <div
          data-testid="progress-stars"
          aria-label={`${completedStars} / ${GAME_CONFIG.ROUND_LENGTH}`}
          className="flex items-center justify-center gap-1 rounded-full border-4 border-amber-200 bg-white/90 px-3 py-2 shadow-sm sm:gap-2 sm:px-5"
        >
          {Array.from({ length: GAME_CONFIG.ROUND_LENGTH }, (_, idx) => (
            <StarIcon
              key={idx}
              filled={idx < completedStars}
              className="h-7 w-7 sm:h-10 sm:w-10"
            />
          ))}
        </div>

        <div className="hidden h-24 w-24 shrink-0 sm:block" aria-hidden="true" />
      </header>

      {/* Big Speaker Replay Button */}
      <section className="flex w-full flex-col items-center justify-center py-3 sm:py-5 landscape:py-2">
        <button
          type="button"
          data-testid="btn-speaker"
          aria-label={language === 'id' ? 'Putar ulang suara' : 'Replay sound'}
          onClick={handleSpeakerClick}
          className={`flex h-28 w-28 items-center justify-center rounded-full border-4 border-slate-800 bg-amber-400 shadow-[0_8px_0_#D97706] transition-transform active:translate-y-1 sm:h-32 sm:w-32 ${
            isWaiting ? 'anim-speaker-pulse' : ''
          }`}
        >
          <SpeakerIcon className="h-16 w-16 sm:h-20 sm:w-20" playing={isPlayingAudio} />
        </button>
      </section>

      {/* Answer Cards Grid */}
      <section className="flex w-full flex-1 flex-col items-center justify-center pb-4">
        <div className={gridClass}>
          {question.optionIds.map((itemId) => {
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
                onPointerLeave={handleCardPointerLeave}
                onClick={() => {
                  if (disabled) return;
                  onTapCard(itemId);
                }}
                style={{
                  opacity: isDimmed ? GAME_CONFIG.DIMMED_OPACITY : 1,
                  transform: isDimmed ? `scale(${GAME_CONFIG.DIMMED_SCALE})` : undefined,
                  borderColor: isCorrect ? '#16A34A' : '#1E293B',
                  boxShadow: isCorrect
                    ? '0 10px 0 #15803D'
                    : isDimmed
                      ? '0 3px 0 #CBD5E1'
                      : `0 9px 0 ${category?.accentColor ?? '#CBD5E1'}`,
                }}
                className={`relative flex aspect-square w-full flex-col items-center justify-center overflow-hidden rounded-[2rem] border-4 bg-white p-3 transition-[opacity,transform,border-color] duration-200 sm:p-5 ${
                  isCorrect ? 'anim-bounce-celebrate z-10 bg-emerald-50' : ''
                } ${isWiggling ? 'anim-wiggle' : ''} ${
                  !disabled ? 'hover:scale-[1.02] active:translate-y-1' : 'cursor-default'
                }`}
              >
                {isCorrect && <SparkleBurst />}
                {isCorrect && (
                  <span className="absolute right-3 top-3 z-20">
                    <CheckBadgeIcon className="h-9 w-9 sm:h-10 sm:w-10" />
                  </span>
                )}

                {failedImages[item.image] ? (
                  <FallbackItemIcon
                    accentColor={category?.accentColor}
                    className="h-3/4 w-3/4"
                  />
                ) : (
                  <img
                    src={item.image}
                    alt=""
                    draggable={false}
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [item.image]: true }))
                    }
                    className={`w-full object-contain ${
                      isCorrect ? 'max-h-[76%]' : 'max-h-[90%]'
                    }`}
                  />
                )}

                {isCorrect && (
                  <span
                    data-testid="correct-card-label"
                    className="mt-1 rounded-full bg-white/90 px-3 py-0.5 text-base font-extrabold text-emerald-900 shadow-sm sm:text-lg"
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
