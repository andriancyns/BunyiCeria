import React from 'react';
import type { ChoiceMode } from '../core/catalogSchema.ts';
import type { Prefs } from '../core/prefsSchema.ts';
import { CloseIcon } from './Icons.tsx';

interface ParentSettingsModalProps {
  prefs: Prefs;
  onUpdatePrefs: (partial: Partial<Omit<Prefs, 'prefsVersion'>>) => void;
  onClose: () => void;
}

const COPY = {
  id: {
    title: 'Area Orang Tua',
    language: 'Bahasa',
    feedbackSfx: 'Efek Suara UI & Perayaan',
    feedbackSfxNote:
      'Suara soal di dalam ronde tetap aktif selalu agar permainan tebak suara tetap berjalan. Untuk membisukan seluruh suara, gunakan tombol volume perangkat.',
    vo: 'Suara Pengucapan (VO)',
    choiceMode: 'Jumlah Pilihan Kartu',
    choiceAuto: 'Otomatis (2 → 3)',
    choice2: '2 Kartu',
    choice3: '3 Kartu',
    on: 'Aktif',
    off: 'Mati',
    privacy: '100% offline setelah dimuat pertama kali. Tanpa akun, tanpa iklan, dan tanpa pelacakan pihak ketiga.',
    close: 'Tutup',
  },
  en: {
    title: 'Parent Area',
    language: 'Language',
    feedbackSfx: 'UI & Celebration Sound Effects',
    feedbackSfxNote:
      'Question sounds always stay enabled so the guessing game never breaks. Use your device volume buttons to mute all audio.',
    vo: 'Voice Prompts & Labels (VO)',
    choiceMode: 'Number of Card Choices',
    choiceAuto: 'Auto (2 → 3)',
    choice2: '2 Cards',
    choice3: '3 Cards',
    on: 'On',
    off: 'Off',
    privacy: '100% offline after first load. No accounts, no ads, and no third-party tracking.',
    close: 'Close',
  },
} as const;

export const ParentSettingsModal: React.FC<ParentSettingsModalProps> = ({
  prefs,
  onUpdatePrefs,
  onClose,
}) => {
  const t = COPY[prefs.language];

  const choiceOptions: { value: ChoiceMode; label: string; testId: string }[] = [
    { value: 'auto', label: t.choiceAuto, testId: 'select-choice-auto' },
    { value: '2', label: t.choice2, testId: 'select-choice-2' },
    { value: '3', label: t.choice3, testId: 'select-choice-3' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
    >
      <div
        data-testid="panel-parent-settings"
        className="w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-[2rem] border-4 border-slate-800 bg-white p-6 shadow-2xl"
      >
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-extrabold text-slate-900">{t.title}</h2>
          <button
            type="button"
            data-testid="btn-parent-close"
            aria-label={t.close}
            onClick={onClose}
            className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-slate-300 bg-slate-100 transition hover:bg-slate-200 active:scale-95"
          >
            <CloseIcon className="h-6 w-6" />
          </button>
        </div>

        <div className="space-y-5">
          {/* Language */}
          <div>
            <p className="mb-2 text-sm font-bold text-slate-700">{t.language}</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                data-testid="toggle-lang-id"
                aria-pressed={prefs.language === 'id'}
                onClick={() => onUpdatePrefs({ language: 'id' })}
                className={`rounded-2xl border-2 px-4 py-3 text-base font-extrabold transition ${
                  prefs.language === 'id'
                    ? 'border-sky-700 bg-sky-100 text-sky-900'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Bahasa Indonesia (ID)
              </button>
              <button
                type="button"
                data-testid="toggle-lang-en"
                aria-pressed={prefs.language === 'en'}
                onClick={() => onUpdatePrefs({ language: 'en' })}
                className={`rounded-2xl border-2 px-4 py-3 text-base font-extrabold transition ${
                  prefs.language === 'en'
                    ? 'border-sky-700 bg-sky-100 text-sky-900'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                English (EN)
              </button>
            </div>
          </div>

          {/* Feedback SFX */}
          <div className="rounded-2xl border-2 border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-base font-bold text-slate-800">{t.feedbackSfx}</span>
              <button
                type="button"
                data-testid="toggle-feedback-sfx"
                aria-pressed={prefs.feedbackSfxEnabled}
                onClick={() =>
                  onUpdatePrefs({ feedbackSfxEnabled: !prefs.feedbackSfxEnabled })
                }
                className={`min-w-[84px] rounded-full border-2 px-4 py-2 text-sm font-extrabold transition ${
                  prefs.feedbackSfxEnabled
                    ? 'border-emerald-700 bg-emerald-400 text-emerald-950'
                    : 'border-slate-400 bg-slate-200 text-slate-700'
                }`}
              >
                {prefs.feedbackSfxEnabled ? t.on : t.off}
              </button>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              {t.feedbackSfxNote}
            </p>
          </div>

          {/* VO Toggle */}
          <div className="flex items-center justify-between gap-3 rounded-2xl border-2 border-slate-200 bg-slate-50 p-4">
            <span className="text-base font-bold text-slate-800">{t.vo}</span>
            <button
              type="button"
              data-testid="toggle-vo"
              aria-pressed={prefs.voEnabled}
              onClick={() => onUpdatePrefs({ voEnabled: !prefs.voEnabled })}
              className={`min-w-[84px] rounded-full border-2 px-4 py-2 text-sm font-extrabold transition ${
                prefs.voEnabled
                  ? 'border-emerald-700 bg-emerald-400 text-emerald-950'
                  : 'border-slate-400 bg-slate-200 text-slate-700'
              }`}
            >
              {prefs.voEnabled ? t.on : t.off}
            </button>
          </div>

          {/* Choice mode */}
          <div>
            <p className="mb-2 text-sm font-bold text-slate-700">{t.choiceMode}</p>
            <div className="grid grid-cols-3 gap-2">
              {choiceOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  data-testid={opt.testId}
                  aria-pressed={prefs.choiceMode === opt.value}
                  onClick={() => onUpdatePrefs({ choiceMode: opt.value })}
                  className={`rounded-2xl border-2 px-2 py-3 text-sm font-extrabold transition ${
                    prefs.choiceMode === opt.value
                      ? 'border-amber-600 bg-amber-200 text-amber-950'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Privacy summary */}
          <p className="rounded-2xl bg-emerald-50 p-3 text-xs font-semibold leading-relaxed text-emerald-900">
            {t.privacy}
          </p>
        </div>
      </div>
    </div>
  );
};
