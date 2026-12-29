import React from 'react';

interface IconProps {
  className?: string;
}

export const PlayIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M18 12.5C18 9.2 21.6 7.2 24.4 8.9L52.6 26.4C55.2 28 55.2 31.9 52.6 33.5L24.4 51C21.6 52.7 18 50.7 18 47.4V12.5Z"
      fill="currentColor"
      stroke="#1E293B"
      strokeWidth="4"
      strokeLinejoin="round"
    />
  </svg>
);

export const HomeIcon: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M10 30L32 12L54 30V50C54 52.2 52.2 54 50 54H14C11.8 54 10 52.2 10 50V30Z"
      fill="#FDE68A"
      stroke="#1E293B"
      strokeWidth="4.5"
      strokeLinejoin="round"
    />
    <path
      d="M6 31L32 10L58 31"
      stroke="#F97316"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <rect
      x="25"
      y="36"
      width="14"
      height="18"
      rx="4"
      fill="#F59E0B"
      stroke="#1E293B"
      strokeWidth="4"
    />
  </svg>
);

export const SpeakerIcon: React.FC<{ className?: string; playing?: boolean }> = ({
  className = 'w-16 h-16',
  playing = false,
}) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <path
      d="M14 31C14 27.7 16.7 25 20 25H30L46 13C48.7 11 52.5 12.9 52.5 16.3V63.7C52.5 67.1 48.7 69 46 67L30 55H20C16.7 55 14 52.3 14 49V31Z"
      fill="#FFFFFF"
      stroke="#1E293B"
      strokeWidth="5"
      strokeLinejoin="round"
    />
    <path
      d="M60 30C64 34 64 46 60 50"
      stroke="#FEF08A"
      strokeWidth="5.5"
      strokeLinecap="round"
      className={playing ? 'anim-sound-wave' : ''}
    />
    <path
      d="M67 21C74.5 29.5 74.5 50.5 67 59"
      stroke="#FFFFFF"
      strokeWidth="5.5"
      strokeLinecap="round"
      className={playing ? 'anim-sound-wave' : ''}
      style={playing ? { animationDelay: '180ms' } : undefined}
    />
  </svg>
);

export const StarIcon: React.FC<{ filled: boolean; className?: string }> = ({
  filled,
  className = 'w-9 h-9',
}) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    className={`${className} ${filled ? 'anim-star-pop' : ''}`}
    aria-hidden="true"
  >
    <path
      d="M32 7L39.7 22.6L57 25.1L44.5 37.3L47.5 54.5L32 46.3L16.5 54.5L19.5 37.3L7 25.1L24.3 22.6L32 7Z"
      fill={filled ? '#FACC15' : '#E2E8F0'}
      stroke={filled ? '#B45309' : '#94A3B8'}
      strokeWidth="4.2"
      strokeLinejoin="round"
    />
    {filled && (
      <circle cx="27" cy="24" r="3.2" fill="#FEF9C3" />
    )}
  </svg>
);

export const LockIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M16 21V15C16 10.6 19.6 7 24 7C28.4 7 32 10.6 32 15V21"
      stroke="#475569"
      strokeWidth="4.5"
      strokeLinecap="round"
    />
    <rect
      x="11"
      y="20"
      width="26"
      height="21"
      rx="6"
      fill="#F1F5F9"
      stroke="#475569"
      strokeWidth="4"
    />
    <circle cx="24" cy="30" r="3.2" fill="#475569" />
  </svg>
);

export const ReplayIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M50 32C50 41.9 41.9 50 32 50C22.1 50 14 41.9 14 32C14 22.1 22.1 14 32 14C39 14 45.1 18 48 23.8"
      stroke="#FFFFFF"
      strokeWidth="7"
      strokeLinecap="round"
    />
    <path
      d="M49 12V25H36"
      stroke="#FFFFFF"
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M14 14L34 34M34 14L14 34"
      stroke="#334155"
      strokeWidth="5.5"
      strokeLinecap="round"
    />
  </svg>
);

export const CheckBadgeIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <circle cx="24" cy="24" r="20" fill="#22C55E" stroke="#14532D" strokeWidth="3.5" />
    <path
      d="M15 24.5L21.5 31L34 18"
      stroke="#FFFFFF"
      strokeWidth="5.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const FallbackItemIcon: React.FC<{ accentColor?: string; className?: string }> = ({
  accentColor = '#F59E0B',
  className = 'w-28 h-28',
}) => (
  <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
    <circle cx="60" cy="60" r="48" fill={accentColor} fillOpacity="0.22" stroke={accentColor} strokeWidth="6" />
    <path
      d="M60 32L67 48L84 50L71 61L75 78L60 69L45 78L49 61L36 50L53 48L60 32Z"
      fill={accentColor}
      stroke="#1E293B"
      strokeWidth="4.5"
      strokeLinejoin="round"
    />
  </svg>
);

export const SparkleBurst: React.FC = () => (
  <div className="confetti-layer pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    {[
      { left: '12%', top: '16%', bg: '#FACC15', delay: '0s', dur: '1.8s' },
      { left: '84%', top: '14%', bg: '#38BDF8', delay: '0.1s', dur: '1.7s' },
      { left: '22%', top: '76%', bg: '#FB7185', delay: '0.15s', dur: '1.9s' },
      { left: '78%', top: '78%', bg: '#34D399', delay: '0.05s', dur: '1.8s' },
    ].map((dot, idx) => (
      <span
        key={idx}
        className="absolute block h-4 w-4 rounded-full anim-star-pop"
        style={{
          left: dot.left,
          top: dot.top,
          backgroundColor: dot.bg,
          animationDelay: dot.delay,
        }}
      />
    ))}
  </div>
);

export const ConfettiLayer: React.FC = () => {
  const pieces = [
    { left: '6%', color: '#F59E0B', delay: '0s', dur: '2.7s' },
    { left: '16%', color: '#38BDF8', delay: '0.4s', dur: '3.0s' },
    { left: '28%', color: '#10B981', delay: '0.2s', dur: '2.5s' },
    { left: '40%', color: '#FB7185', delay: '0.8s', dur: '2.9s' },
    { left: '52%', color: '#FACC15', delay: '0.1s', dur: '2.6s' },
    { left: '64%', color: '#A855F7', delay: '0.5s', dur: '3.1s' },
    { left: '76%', color: '#F97316', delay: '0.3s', dur: '2.8s' },
    { left: '88%', color: '#0EA5E9', delay: '0.7s', dur: '2.5s' },
    { left: '22%', color: '#FACC15', delay: '1.2s', dur: '2.8s' },
    { left: '58%', color: '#10B981', delay: '1.0s', dur: '2.7s' },
    { left: '82%', color: '#FB7185', delay: '1.4s', dur: '3.0s' },
  ];

  return (
    <div className="confetti-layer pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {pieces.map((p, idx) => (
        <span
          key={idx}
          className="anim-confetti absolute top-0 block h-4 w-3 rounded-sm"
          style={
            {
              left: p.left,
              backgroundColor: p.color,
              '--confetti-delay': p.delay,
              '--confetti-dur': p.dur,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
