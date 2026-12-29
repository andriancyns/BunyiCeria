import React, { useState } from 'react';
import type { ChoiceMode } from '../core/catalogSchema.ts';
import type { AutoReplayDelayMs, Prefs } from '../core/prefsSchema.ts';
import { CloseIcon, ShieldIcon } from './Icons.tsx';

interface ParentSettingsModalProps {
  prefs: Prefs;
  stickerCount: number;
  totalStickers: number;
  onUpdatePrefs: (partial: Partial<Omit<Prefs, 'prefsVersion'>>) => void;
  onResetStickers: () => void;
  onClose: () => void;
}

const COPY = {
  id: {
    title: 'Area Orang Tua',
    language: 'Bahasa',
    feedbackSfx: 'Efek Suara UI & Perayaan',
    feedbackSfxNote:
      'Suara soal tetap selalu aktif agar permainan tebak suara berjalan normal. Gunakan tombol volume perangkat untuk membisukan seluruh suara.',
    vo: 'Suara Pengucapan (VO)',
    autoReplay: 'Ulang Otomatis Suara Soal',
    autoReplayDelay: 'Jeda Ulang Otomatis',
    choiceMode: 'Jumlah Pilihan Kartu',
    choiceAuto: 'Otomatis',
    choiceAutoSub: '2 → 3',
    choice2: '2 Kartu',
    choice3: '3 Kartu',
    stickersTitle: 'Buku Stiker',
    resetStickers: 'Reset Stiker',
    resetConfirm: 'Yakin Reset?',
    resetCancel: 'Batal',
    privacy: '100% offline setelah muat pertama. Tanpa akun, tanpa iklan, dan tanpa pelacakan pihak ketiga.',
    close: 'Tutup',
  },
  en: {
    title: 'Parent Area',
    language: 'Language',
    feedbackSfx: 'UI & Celebration Effects',
    feedbackSfxNote:
      'Question sounds always remain enabled so the guessing game works properly. Use your device volume buttons to mute all audio.',
    vo: 'Voice Prompts & Labels (VO)',
    autoReplay: 'Auto-Replay Question Sound',
    autoReplayDelay: 'Auto-Replay Delay',
    choiceMode: 'Card Choices',
    choiceAuto: 'Auto',
    choiceAutoSub: '2 → 3',
    choice2: '2 Cards',
    choice3: '3 Cards',
    stickersTitle: 'Sticker Book',
    resetStickers: 'Reset Stickers',
    resetConfirm: 'Confirm Reset?',
    resetCancel: 'Cancel',
    privacy: '100% offline after first load. No accounts, no ads, and no third-party tracking.',
    close: 'Close',
  },
} as const;

const SwitchPill: React.FC<{
  testId: string;
  checked: boolean;
  onToggle: () => void;
  label: string;
}> = ({ testId, checked, onToggle, label }) => (
  <button
    type="button"
    role="switch"
    data-testid={testId}
    aria-checked={checked}
    aria-pressed={checked}
    aria-label={label}
    onClick={onToggle}
    className={`relative inline-flex h-9 w-16 shrink-0 items-center rounded-full border-2 border-white p-1 transition-colors duration-200 shadow-inner ${
      checked ? 'bg-emerald-500' : 'bg-[#D8CBB8]'
    }`}
  >
    <span
      className={`h-6 w-6 rounded-full bg-white shadow-md transition-transform duration-200 ${
        checked ? 'translate-x-7' : 'translate-x-0'
      }`}
    />
  </button>
);

const MiniCardsIcon: React.FC<{ count: 2 | 3 }> = ({ count }) => (
  <span className="flex items-center justify-center gap-1" aria-hidden="true">
    {Array.from({ length: count }, (_, idx) => (
      <span
        key={idx}
        className="h-4 w-3.5 rounded-[4px] border border-[#C6AF96] bg-white shadow-xs"
      />
    ))}
  </span>
);

export const ParentSettingsModal: React.FC<ParentSettingsModalProps> = ({
  prefs,
  stickerCount,
  totalStickers,
  onUpdatePrefs,
  onResetStickers,
  onClose,
}) => {
  const t = COPY[prefs.language];
  const [confirmingReset, setConfirmingReset] = useState(false);
  const delayOptions: AutoReplayDelayMs[] = [6000, 9000, 12000];

  const choiceOptions: {
    value: ChoiceMode;
    label: string;
    sub?: string;
    testId: string;
    icon: React.ReactNode;
  }[] = [
    {
      value: 'auto',
      label: t.choiceAuto,
      sub: t.choiceAutoSub,
      testId: 'select-choice-auto',
      icon: (
        <span className="flex items-center gap-1">
          <MiniCardsIcon count={2} />
          <span className="text-[10px] font-bold text-[#9A7A5F]">→</span>
          <MiniCardsIcon count={3} />
        </span>
      ),
    },
    {
      value: '2',
      label: t.choice2,
      testId: 'select-choice-2',
      icon: <MiniCardsIcon count={2} />,
    },
    {
      value: '3',
      label: t.choice3,
      testId: 'select-choice-3',
      icon: <MiniCardsIcon count={3} />,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#3A2416]/45 p-3 backdrop-blur-sm sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
    >
      <div
        data-testid="panel-parent-settings"
        className="w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-[1.75rem] border-[4px] border-white bg-[#FFFDF8] p-4 shadow-[0_24px_60px_-12px_rgba(58,36,22,0.4)] sm:rounded-[2.25rem] sm:border-[5px] sm:p-6"
      >
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#4A2E1B]">
            {t.title}
          </h2>
          <button
            type="button"
            data-testid="btn-parent-close"
            aria-label={t.close}
            onClick={onClose}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5ECE0] transition hover:bg-[#EADBC8] active:scale-95"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5">
          {/* Language segmented pills */}
          <div>
            <p className="mb-2.5 text-sm font-bold text-[#7C5840]">{t.language}</p>
            <div className="grid grid-cols-2 gap-2 rounded-2xl bg-[#F5ECE0] p-1.5 sm:gap-2.5">
              <button
                type="button"
                data-testid="toggle-lang-id"
                aria-pressed={prefs.language === 'id'}
                onClick={() => onUpdatePrefs({ language: 'id' })}
                className={`rounded-xl px-2 py-2.5 text-xs font-extrabold transition sm:px-4 sm:text-sm ${
                  prefs.language === 'id'
                    ? 'bg-white text-[#0369A1] shadow-sm'
                    : 'text-[#7C5840] hover:text-[#4A2E1B]'
                }`}
              >
                Bahasa Indonesia
              </button>
              <button
                type="button"
                data-testid="toggle-lang-en"
                aria-pressed={prefs.language === 'en'}
                onClick={() => onUpdatePrefs({ language: 'en' })}
                className={`rounded-xl px-2 py-2.5 text-xs font-extrabold transition sm:px-4 sm:text-sm ${
                  prefs.language === 'en'
                    ? 'bg-white text-[#0369A1] shadow-sm'
                    : 'text-[#7C5840] hover:text-[#4A2E1B]'
                }`}
              >
                English
              </button>
            </div>
          </div>

          {/* Audio switches */}
          <div className="space-y-3 rounded-3xl bg-[#FBF6EE] p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-base font-extrabold text-[#4A2E1B]">{t.feedbackSfx}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#7C5840]">
                  {t.feedbackSfxNote}
                </p>
              </div>
              <SwitchPill
                testId="toggle-feedback-sfx"
                checked={prefs.feedbackSfxEnabled}
                label={t.feedbackSfx}
                onToggle={() =>
                  onUpdatePrefs({ feedbackSfxEnabled: !prefs.feedbackSfxEnabled })
                }
              />
            </div>

            <div className="h-px bg-[#EFE4D6]" />

            <div className="flex items-center justify-between gap-4">
              <p className="text-base font-extrabold text-[#4A2E1B]">{t.vo}</p>
              <SwitchPill
                testId="toggle-vo"
                checked={prefs.voEnabled}
                label={t.vo}
                onToggle={() => onUpdatePrefs({ voEnabled: !prefs.voEnabled })}
              />
            </div>

            <div className="h-px bg-[#EFE4D6]" />

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4">
                <p className="text-base font-extrabold text-[#4A2E1B]">{t.autoReplay}</p>
                <SwitchPill
                  testId="toggle-auto-replay"
                  checked={prefs.autoReplayEnabled}
                  label={t.autoReplay}
                  onToggle={() =>
                    onUpdatePrefs({ autoReplayEnabled: !prefs.autoReplayEnabled })
                  }
                />
              </div>

              {prefs.autoReplayEnabled && (
                <div>
                  <p className="mb-1.5 text-xs font-bold text-[#7C5840]">
                    {t.autoReplayDelay}
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {delayOptions.map((ms) => {
                      const selected = prefs.autoReplayDelayMs === ms;
                      const seconds = ms / 1000;
                      return (
                        <button
                          key={ms}
                          type="button"
                          data-testid={`select-auto-replay-${seconds}s`}
                          aria-pressed={selected}
                          onClick={() => onUpdatePrefs({ autoReplayDelayMs: ms })}
                          className={`rounded-xl border-2 px-3 py-2 text-xs font-extrabold transition ${
                            selected
                              ? 'border-sky-500 bg-sky-50 text-[#0369A1]'
                              : 'border-[#EFE4D6] bg-white text-[#7C5840] hover:border-[#DFCBB6]'
                          }`}
                        >
                          {seconds} {prefs.language === 'id' ? 'dtk' : 's'}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sticker Book Reset (2-step confirmation) */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-[#FBF6EE] p-4">
            <div>
              <p className="text-base font-extrabold text-[#4A2E1B]">{t.stickersTitle}</p>
              <p className="text-xs font-bold text-[#7C5840]">
                {stickerCount} / {totalStickers}
              </p>
            </div>
            {confirmingReset ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  data-testid="btn-cancel-reset-stickers"
                  onClick={() => setConfirmingReset(false)}
                  className="rounded-xl border-2 border-[#DFCBB6] bg-white px-3 py-2 text-xs font-extrabold text-[#7C5840] transition hover:bg-[#F5ECE0]"
                >
                  {t.resetCancel}
                </button>
                <button
                  type="button"
                  data-testid="btn-confirm-reset-stickers"
                  onClick={() => {
                    onResetStickers();
                    setConfirmingReset(false);
                  }}
                  className="rounded-xl border-2 border-rose-500 bg-rose-500 px-3 py-2 text-xs font-extrabold text-white transition hover:bg-rose-600"
                >
                  {t.resetConfirm}
                </button>
              </div>
            ) : (
              <button
                type="button"
                data-testid="btn-reset-stickers"
                disabled={stickerCount === 0}
                onClick={() => setConfirmingReset(true)}
                className="rounded-xl border-2 border-rose-200 bg-white px-3.5 py-2 text-xs font-extrabold text-rose-700 transition hover:bg-rose-50 disabled:cursor-default disabled:opacity-45"
              >
                {t.resetStickers}
              </button>
            )}
          </div>

          {/* Choice mode cards */}
          <div>
            <p className="mb-2.5 text-sm font-bold text-[#7C5840]">{t.choiceMode}</p>
            <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
              {choiceOptions.map((opt) => {
                const selected = prefs.choiceMode === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    data-testid={opt.testId}
                    aria-pressed={selected}
                    onClick={() => onUpdatePrefs({ choiceMode: opt.value })}
                    className={`flex flex-col items-center gap-1.5 rounded-2xl border-2 px-1.5 py-2.5 text-center transition sm:gap-2 sm:px-2 sm:py-3 ${
                      selected
                        ? 'border-amber-500 bg-amber-50 text-[#92400E] shadow-sm'
                        : 'border-[#EFE4D6] bg-white text-[#7C5840] hover:border-[#DFCBB6]'
                    }`}
                  >
                    {opt.icon}
                    <span className="text-[11px] font-extrabold leading-tight sm:text-sm">
                      {opt.label}
                      {opt.sub ? ` (${opt.sub})` : ''}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Privacy note */}
          <div className="flex items-start gap-3 rounded-2xl bg-emerald-50/90 p-3.5 text-xs font-semibold leading-relaxed text-emerald-900">
            <ShieldIcon className="mt-0.5 h-5 w-5 shrink-0" />
            <p>{t.privacy}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
