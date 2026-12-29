import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GAME_CONFIG } from '../config/constants.ts';
import { pickItemSfx, type Catalog, type Language } from '../core/catalogSchema.ts';
import {
  createSequenceRound,
  type SequenceQuestion,
} from '../core/sequenceGenerator.ts';
import { audioController } from '../services/audioController.ts';
import {
  CheckBadgeIcon,
  ConfettiLayer,
  FallbackItemIcon,
  HomeIcon,
  ReplayIcon,
  SoundBuddyMascot,
  SpeakerIcon,
  StarIcon,
} from './Icons.tsx';
import { StorybookBackdrop } from './StorybookBackdrop.tsx';

interface SequenceModeScreenProps {
  catalog: Catalog;
  language: Language;
  feedbackSfxEnabled: boolean;
  onBackHome: () => void;
}

const CAT_BG_CLASS: Record<string, string> = {
  animals: 'cat-bg-animals',
  vehicles: 'cat-bg-vehicles',
  home_nature: 'cat-bg-home_nature',
};

function waitMs(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const SequenceModeScreen: React.FC<SequenceModeScreenProps> = ({
  catalog,
  language,
  feedbackSfxEnabled,
  onBackHome,
}) => {
  const [questions, setQuestions] = useState<SequenceQuestion[]>(() =>
    createSequenceRound(catalog),
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [pickedIds, setPickedIds] = useState<string[]>([]);
  const [playingSlot, setPlayingSlot] = useState<0 | 1 | null>(null);
  const [phase, setPhase] = useState<'playing' | 'waiting' | 'wrong' | 'correct' | 'complete'>('playing');
  const [wrongCardId, setWrongCardId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const seqRef = useRef<number>(0);

  const itemMap = useMemo(
    () => new Map(catalog.items.map((item) => [item.id, item])),
    [catalog.items],
  );

  const currentQuestion = questions[currentIndex] ?? null;

  const playPair = useCallback(
    async (question: SequenceQuestion) => {
      const seq = audioController.nextSeqId();
      seqRef.current = seq;
      setPhase('playing');
      setPlayingSlot(null);

      const firstItem = itemMap.get(question.sequenceIds[0]);
      const secondItem = itemMap.get(question.sequenceIds[1]);

      if (firstItem) {
        setPlayingSlot(0);
        await audioController.playClip(pickItemSfx(firstItem), seq);
      }
      if (seqRef.current !== seq) return;

      setPlayingSlot(null);
      await waitMs(GAME_CONFIG.SEQUENCE_GAP_MS);
      if (seqRef.current !== seq) return;

      if (secondItem) {
        setPlayingSlot(1);
        await audioController.playClip(pickItemSfx(secondItem), seq);
      }
      if (seqRef.current !== seq) return;

      setPlayingSlot(null);
      setPhase('waiting');
    },
    [itemMap],
  );

  useEffect(() => {
    if (!currentQuestion || phase === 'complete') return;
    void playPair(currentQuestion);
    return () => {
      seqRef.current = audioController.nextSeqId();
    };
    // Only trigger when advancing to a new question or restarting round
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, questions]);

  const handleReplay = () => {
    if (!currentQuestion || phase === 'correct' || phase === 'wrong' || phase === 'complete') {
      return;
    }
    audioController.unlock();
    void playPair(currentQuestion);
  };

  const handleTapCard = async (cardId: string) => {
    if (!currentQuestion || phase !== 'waiting') return;
    audioController.unlock();

    const stepIndex = pickedIds.length;
    const expectedId = currentQuestion.sequenceIds[stepIndex];

    if (cardId === expectedId) {
      const nextPicked = [...pickedIds, cardId];
      setPickedIds(nextPicked);

      if (nextPicked.length < 2) {
        const tapSeq = audioController.nextSeqId();
        seqRef.current = tapSeq;
        if (feedbackSfxEnabled) {
          void audioController.playClip(catalog.systemAudio.uiTapSfx, tapSeq);
        }
        return;
      }

      // Both sounds matched in order!
      const seq = audioController.nextSeqId();
      seqRef.current = seq;
      setPhase('correct');
      if (feedbackSfxEnabled) {
        await audioController.playClip(catalog.systemAudio.feedbackCorrectSfx, seq);
      }
      await waitMs(900);
      if (seqRef.current !== seq) return;

      if (currentIndex + 1 >= questions.length) {
        setPhase('complete');
        if (feedbackSfxEnabled) {
          void audioController.playClip(catalog.systemAudio.roundCompleteSfx, seq);
        }
      } else {
        setPickedIds([]);
        setCurrentIndex((prev) => prev + 1);
      }
      return;
    }

    // Wrong tap: gentle wiggle, reset current pick, replay sequence
    const seq = audioController.nextSeqId();
    seqRef.current = seq;
    setWrongCardId(cardId);
    setPhase('wrong');
    const minWait = waitMs(GAME_CONFIG.WRONG_WIGGLE_MS);
    if (feedbackSfxEnabled) {
      await Promise.all([
        minWait,
        audioController.playClip(catalog.systemAudio.feedbackWrongSfx, seq),
      ]);
    } else {
      await minWait;
    }
    if (seqRef.current !== seq) return;
    setWrongCardId(null);
    setPickedIds([]);
    void playPair(currentQuestion);
  };

  const handleRestart = () => {
    audioController.unlock();
    setPickedIds([]);
    setCurrentIndex(0);
    setPhase('playing');
    setQuestions(createSequenceRound(catalog));
  };

  const handleHome = () => {
    seqRef.current = audioController.nextSeqId();
    onBackHome();
  };

  if (phase === 'complete') {
    return (
      <main
        data-testid="screen-sequence-complete"
        className="game-surface safe-screen relative flex min-h-dvh w-full flex-col items-center justify-center gap-6 sm:gap-8 sm:px-6 sm:py-8"
      >
        <StorybookBackdrop variant="celebrate" />
        <ConfettiLayer />
        <div className="relative z-20 flex flex-col items-center gap-5 sm:gap-6">
          <div className="flex items-center gap-2" aria-label={`${questions.length} / ${questions.length}`}>
            {questions.map((q) => (
              <StarIcon key={q.index} filled className="h-12 w-12 sm:h-16 sm:w-16" />
            ))}
          </div>
          <SoundBuddyMascot
            happy
            className="anim-mascot-bob h-28 w-32 drop-shadow-[0_14px_22px_rgba(217,119,6,0.28)] sm:h-44 sm:w-48"
          />
          <div className="flex items-center gap-5 sm:gap-7">
            <button
              type="button"
              data-testid="btn-sequence-replay"
              aria-label={language === 'id' ? 'Main Lagi' : 'Play Again'}
              onClick={handleRestart}
              className="flex h-24 w-24 items-center justify-center rounded-[1.85rem] border-[5px] border-white bg-gradient-to-b from-emerald-400 to-emerald-600 shadow-[0_10px_0_#047857,0_20px_32px_-8px_rgba(16,185,129,0.45)] transition-transform hover:scale-105 active:translate-y-1.5 sm:h-32 sm:w-32 sm:rounded-[2.25rem] sm:border-[6px]"
            >
              <ReplayIcon className="h-12 w-12 sm:h-16 sm:w-16" />
            </button>
            <button
              type="button"
              data-testid="btn-sequence-home"
              aria-label={language === 'id' ? 'Beranda' : 'Home'}
              onClick={handleHome}
              className="flex h-24 w-24 items-center justify-center rounded-[1.85rem] border-[5px] border-white bg-gradient-to-b from-amber-300 to-amber-500 shadow-[0_10px_0_#B45309,0_20px_32px_-8px_rgba(217,119,6,0.4)] transition-transform hover:scale-105 active:translate-y-1.5 sm:h-32 sm:w-32 sm:rounded-[2.25rem] sm:border-[6px]"
            >
              <HomeIcon className="h-12 w-12 sm:h-16 sm:w-16" />
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (!currentQuestion) return null;

  return (
    <main
      data-testid="screen-sequence-mode"
      className="game-surface safe-screen relative flex min-h-dvh w-full flex-col items-center sm:px-6 sm:pb-10 sm:pt-3"
    >
      <StorybookBackdrop variant="play" />

      <header className="relative z-10 flex w-full max-w-5xl items-center justify-between gap-2">
        <button
          type="button"
          data-testid="btn-sequence-home"
          aria-label={language === 'id' ? 'Kembali ke Beranda' : 'Back to Home'}
          onClick={handleHome}
          className="toy-pill-nav flex h-16 w-16 shrink-0 items-center justify-center rounded-[1.5rem] sm:h-24 sm:w-24 sm:rounded-[1.75rem]"
        >
          <HomeIcon className="h-9 w-9 sm:h-12 sm:w-12" />
        </button>

        <div
          data-testid="sequence-stars"
          aria-label={`${currentIndex} / ${questions.length}`}
          className="star-tray flex items-center gap-1.5 rounded-full px-3.5 py-2 sm:gap-2 sm:px-5 sm:py-2.5"
        >
          {questions.map((q, idx) => (
            <StarIcon key={q.index} filled={idx < currentIndex} className="h-6 w-6 sm:h-9 sm:w-9" />
          ))}
        </div>

        <div className="hidden h-24 w-24 shrink-0 sm:block" aria-hidden="true" />
      </header>

      {/* Speaker + 2 Sequence Slots (horizontal on phones to save vertical space) */}
      <section className="relative z-10 flex w-full max-w-lg flex-row items-center justify-center gap-3 py-3 sm:gap-5 sm:py-4">
        <button
          type="button"
          data-testid="btn-sequence-speaker"
          aria-label={language === 'id' ? 'Putar ulang 2 suara' : 'Replay 2 sounds'}
          onClick={handleReplay}
          className={`toy-speaker flex h-20 w-20 shrink-0 items-center justify-center rounded-full sm:h-28 sm:w-28 ${
            phase === 'waiting' ? 'anim-speaker-breathe' : ''
          }`}
        >
          <SpeakerIcon className="h-11 w-11 translate-x-0.5 sm:h-16 sm:w-16" playing={phase === 'playing'} />
        </button>

        <div className="flex items-center gap-2.5 sm:gap-4" aria-label="1 → 2">
          {[0, 1].map((slot) => {
            const pickedId = pickedIds[slot];
            const pickedItem = pickedId ? itemMap.get(pickedId) : null;
            const isSlotPlaying = playingSlot === slot;
            return (
              <div
                key={slot}
                data-testid={`sequence-slot-${slot}`}
                className={`flex h-16 w-16 items-center justify-center overflow-hidden rounded-[1.25rem] border-4 border-white shadow-md transition sm:h-24 sm:w-24 sm:rounded-[1.5rem] ${
                  pickedItem
                    ? 'bg-emerald-50 ring-4 ring-emerald-400'
                    : isSlotPlaying
                      ? 'scale-105 bg-amber-100 ring-4 ring-amber-400'
                      : 'bg-white/75'
                }`}
              >
                {pickedItem ? (
                  <img
                    src={pickedItem.image}
                    alt={pickedItem.label[language]}
                    className={`h-full w-full ${
                      pickedItem.image.endsWith('.webp') ? 'object-cover' : 'p-2 object-contain'
                    }`}
                  />
                ) : (
                  <span className="text-xl font-extrabold text-[#9A7A5F] sm:text-2xl">
                    {slot + 1}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 3 Answer Cards */}
      <section className="relative z-10 flex w-full flex-1 flex-col items-center justify-center pb-4">
        <div className="cards-grid-3">
          {currentQuestion.optionIds.map((itemId) => {
            const item = itemMap.get(itemId);
            if (!item) return null;
            const isPicked = pickedIds.includes(itemId);
            const isWrong = phase === 'wrong' && wrongCardId === itemId;
            const bgClass = CAT_BG_CLASS[item.categoryId] ?? 'cat-bg-default';
            const disabled = phase !== 'waiting' || isPicked;

            return (
              <button
                key={`${currentQuestion.index}-${itemId}`}
                type="button"
                data-testid={`sequence-card-${itemId}`}
                disabled={disabled}
                aria-label={item.label[language]}
                onClick={() => void handleTapCard(itemId)}
                className={`relative flex aspect-square w-full flex-col items-center justify-center overflow-hidden rounded-[1.5rem] sm:rounded-[2.25rem] ${
                  item.image.endsWith('.webp') ? 'p-0' : 'p-3 sm:p-6'
                } ${bgClass} ${
                  isPicked
                    ? 'toy-card-correct opacity-85'
                    : isWrong
                      ? 'toy-card-wrong anim-wiggle'
                      : 'toy-card'
                } ${disabled ? 'cursor-default' : 'cursor-pointer'}`}
              >
                {isPicked && (
                  <span className="absolute right-3 top-3 z-20 drop-shadow-md">
                    <CheckBadgeIcon className="h-9 w-9" />
                  </span>
                )}
                {failedImages[item.image] ? (
                  <FallbackItemIcon className="h-3/4 w-3/4" />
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
                        : 'max-h-[85%] w-full object-contain drop-shadow-[0_10px_14px_rgba(74,46,27,0.16)]'
                    }
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
};
