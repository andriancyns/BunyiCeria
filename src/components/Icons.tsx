import React, { useId } from 'react';

interface IconProps {
  className?: string;
}

/** Friendly mascot: cheerful chubby flat-vector Sound Buddy wearing headphones with music notes */
export const SoundBuddyMascot: React.FC<{ className?: string; happy?: boolean }> = ({
  className = 'w-28 h-28',
  happy = false,
}) => {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const bodyGradId = `bc-body-${uid}`;
  const cupGradId = `bc-cup-${uid}`;
  const bodyClipId = `bc-body-clip-${uid}`;
  const mouthClipId = `bc-mouth-clip-${uid}`;
  const mouthPath = happy
    ? 'M 99 130 Q 118 134 137 130 C 137 147 128.5 156 118 156 C 107.5 156 99 147 99 130 Z'
    : 'M 103 132 Q 118 135 133 132 C 133 145 126.5 152 118 152 C 109.5 152 103 145 103 132 Z';

  return (
    <svg viewBox="6 14 226 176" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={bodyGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF07A" />
          <stop offset="60%" stopColor="#FFD43B" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id={cupGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#56CCF2" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <clipPath id={bodyClipId}>
          <path d="M 118 68 C 154 68 178 92 179 125 C 180 158 156 177 118 177 C 80 177 56 158 57 125 C 58 92 82 68 118 68 Z" />
        </clipPath>
        <clipPath id={mouthClipId}>
          <path d={mouthPath} />
        </clipPath>
      </defs>

      {/* Die-cut white sticker backing */}
      <g stroke="#FFFFFF" strokeLinejoin="round" strokeLinecap="round" fill="#FFFFFF">
        <path d="M 48 118 C 48 26 188 26 188 118" fill="none" strokeWidth="34" />
        <rect x="28" y="99" width="32" height="50" rx="16" strokeWidth="16" />
        <rect x="176" y="99" width="32" height="50" rx="16" strokeWidth="16" />
        <rect x="21" y="111" width="11" height="26" rx="5.5" strokeWidth="14" />
        <rect x="204" y="111" width="11" height="26" rx="5.5" strokeWidth="14" />
        <path
          d="M 118 68 C 154 68 178 92 179 125 C 180 158 156 177 118 177 C 80 177 56 158 57 125 C 58 92 82 68 118 68 Z"
          strokeWidth="20"
        />
        <g transform="translate(174, 24) rotate(8)">
          <path d="M 12 30 L 12 8 L 36 2 L 36 24" fill="none" strokeWidth="17" />
          <circle cx="6.5" cy="31" r="7" strokeWidth="13" />
          <circle cx="30.5" cy="25" r="7" strokeWidth="13" />
        </g>
        <circle cx="42" cy="54" r="7" strokeWidth="10" />
      </g>

      {/* Playful sparkle dot & sound-wave arc */}
      <circle cx="42" cy="54" r="7" fill="#FEF08A" stroke="#4A2E1B" strokeWidth="3.8" />
      <path
        d="M 27 72 Q 20 60 27 48"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="5.5"
        strokeLinecap="round"
      />

      {/* Headphone Band */}
      <path
        d="M 48 118 C 48 26 188 26 188 118"
        fill="none"
        stroke="#4A2E1B"
        strokeWidth="24"
        strokeLinecap="round"
      />
      <path
        d="M 48 118 C 48 26 188 26 188 118"
        fill="none"
        stroke="#0EA5E9"
        strokeWidth="14.5"
        strokeLinecap="round"
      />
      <path
        d="M 60 72 C 70 57 81 51 91 49"
        fill="none"
        stroke="#7DD3FC"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Top cushion accent */}
      <path
        d="M 98 48.5 Q 118 44.5 138 48.5"
        fill="none"
        stroke="#4A2E1B"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path
        d="M 98 48.5 Q 118 44.5 138 48.5"
        fill="none"
        stroke="#34D399"
        strokeWidth="6.5"
        strokeLinecap="round"
      />

      {/* Headphone Ear Cups */}
      <rect x="21" y="111" width="11" height="26" rx="5.5" fill="#FF7A29" stroke="#4A2E1B" strokeWidth="4.5" />
      <rect x="28" y="99" width="32" height="50" rx="16" fill={`url(#${cupGradId})`} stroke="#4A2E1B" strokeWidth="5.5" />
      <rect x="33" y="106" width="8" height="19" rx="4" fill="#BAE6FD" fillOpacity="0.8" />
      <rect x="50" y="103" width="11" height="42" rx="5.5" fill="#FFFDF8" stroke="#4A2E1B" strokeWidth="4.5" />

      <rect x="204" y="111" width="11" height="26" rx="5.5" fill="#FF7A29" stroke="#4A2E1B" strokeWidth="4.5" />
      <rect x="176" y="99" width="32" height="50" rx="16" fill={`url(#${cupGradId})`} stroke="#4A2E1B" strokeWidth="5.5" />
      <rect x="181" y="106" width="8" height="19" rx="4" fill="#BAE6FD" fillOpacity="0.8" />
      <rect x="175" y="103" width="11" height="42" rx="5.5" fill="#FFFDF8" stroke="#4A2E1B" strokeWidth="4.5" />

      {/* Mascot Chubby Mochi Body */}
      <g clipPath={`url(#${bodyClipId})`}>
        <rect x="50" y="64" width="136" height="118" fill={`url(#${bodyGradId})`} />
        <path
          d="M 50 142 C 74 164 152 168 184 128 L 184 185 L 50 185 Z"
          fill="#F59E0B"
          fillOpacity="0.55"
        />
        <ellipse cx="90" cy="87" rx="15" ry="7" transform="rotate(-22 90 87)" fill="#FFFFFF" fillOpacity="0.65" />
        <circle cx="71" cy="98" r="4" fill="#FFFFFF" fillOpacity="0.55" />
      </g>
      <path
        d="M 118 68 C 154 68 178 92 179 125 C 180 158 156 177 118 177 C 80 177 56 158 57 125 C 58 92 82 68 118 68 Z"
        fill="none"
        stroke="#4A2E1B"
        strokeWidth="6"
        strokeLinejoin="round"
      />

      {/* Rosy Cheeks */}
      <ellipse cx="77" cy="132" rx="9.5" ry="6" fill="#FB7185" fillOpacity="0.58" />
      <ellipse cx="159" cy="132" rx="9.5" ry="6" fill="#FB7185" fillOpacity="0.58" />

      {/* Eyes */}
      {happy ? (
        <>
          <path d="M 83 122 Q 93 108 103 122" fill="none" stroke="#4A2E1B" strokeWidth="6.5" strokeLinecap="round" />
          <path d="M 133 122 Q 143 108 153 122" fill="none" stroke="#4A2E1B" strokeWidth="6.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <ellipse cx="93" cy="120" rx="8.5" ry="10" fill="#4A2E1B" />
          <circle cx="90" cy="116.5" r="3.4" fill="#FFFFFF" />
          <circle cx="95.5" cy="123.5" r="1.6" fill="#FFFFFF" />

          <ellipse cx="143" cy="120" rx="8.5" ry="10" fill="#4A2E1B" />
          <circle cx="140" cy="116.5" r="3.4" fill="#FFFFFF" />
          <circle cx="145.5" cy="123.5" r="1.6" fill="#FFFFFF" />
        </>
      )}

      {/* Joyful Singing Smile */}
      <g clipPath={`url(#${mouthClipId})`}>
        <path d={mouthPath} fill="#4A2E1B" />
        <ellipse cx="118" cy={happy ? 153 : 150} rx={happy ? 12 : 10} ry={happy ? 8 : 7} fill="#FB7185" />
      </g>
      <path d={mouthPath} fill="none" stroke="#4A2E1B" strokeWidth="4" strokeLinejoin="round" />

      {/* Floating Double Music Note (♫) */}
      <g transform="translate(174, 24) rotate(8)">
        <path
          d="M 12 30 L 12 8 L 36 2 L 36 24"
          fill="none"
          stroke="#4A2E1B"
          strokeWidth="11"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="6.5" cy="31" r="7" fill="#34D399" stroke="#4A2E1B" strokeWidth="4.5" />
        <circle cx="30.5" cy="25" r="7" fill="#34D399" stroke="#4A2E1B" strokeWidth="4.5" />
        <path
          d="M 12 30 L 12 8 L 36 2 L 36 24"
          fill="none"
          stroke="#34D399"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M 11 9.5 L 36 3.5" fill="none" stroke="#A7F3D0" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </svg>
  );
};

/** Playful die-cut sticker wordmark matching the Sound Buddy mascot */
export const BrandWordmark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`relative mt-1 inline-flex items-center gap-0.5 rounded-full border-[4px] border-white bg-gradient-to-b from-[#FFFDF8] to-[#FFF2DC] px-4 py-1 shadow-[0_6px_0_#E2C7A6,0_12px_20px_-6px_rgba(74,46,27,0.22)] sm:border-[5px] sm:px-6 sm:py-1.5 ${className}`}
  >
    <svg
      viewBox="0 0 24 24"
      className="mr-1 h-4 w-4 -rotate-12 text-[#34D399] sm:h-5 sm:w-5"
      aria-hidden="true"
    >
      <path
        d="M9 17V6l11-2.5V15"
        fill="none"
        stroke="#4A2E1B"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 17V6l11-2.5V15"
        fill="none"
        stroke="#34D399"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="6.5" cy="17.5" r="3.2" fill="#34D399" stroke="#4A2E1B" strokeWidth="2" />
      <circle cx="17.5" cy="15" r="3.2" fill="#34D399" stroke="#4A2E1B" strokeWidth="2" />
    </svg>
    <span
      className="text-xl font-extrabold tracking-tight text-[#EA580C] sm:text-3xl"
      style={{ textShadow: '0 2px 0 rgba(255, 255, 255, 0.9)' }}
    >
      Bunyi
    </span>
    <span
      className="text-xl font-extrabold tracking-tight text-[#0284C7] sm:text-3xl"
      style={{ textShadow: '0 2px 0 rgba(255, 255, 255, 0.9)' }}
    >
      Ceria
    </span>
    <span
      className="ml-1 inline-block h-2.5 w-2.5 rounded-full border-2 border-[#4A2E1B] bg-[#FFD43B] sm:h-3 sm:w-3"
      aria-hidden="true"
    />
  </div>
);

export const PlayIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M20 12.5C20 8.5 24.4 6.1 27.8 8.2L53.2 24.4C56.3 26.4 56.3 31.1 53.2 33.1L27.8 49.3C24.4 51.4 20 49 20 45V12.5Z"
      fill="#FFFFFF"
      stroke="#C2410C"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    <path
      d="M24 14.5C24 12.5 26 11.4 27.6 12.4L44 22.8"
      stroke="#FEF3C7"
      strokeWidth="3"
      strokeLinecap="round"
      strokeOpacity="0.8"
    />
  </svg>
);

export const HomeIcon: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 31L32 14L52 31V49C52 51.8 49.8 54 47 54H17C14.2 54 12 51.8 12 49V31Z"
      fill="#FDE68A"
      stroke="#4A2E1B"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    <path
      d="M7 31L32 11L57 31"
      stroke="#F97316"
      strokeWidth="6.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M25 54V39C25 35.1 28.1 32 32 32C35.9 32 39 35.1 39 39V54"
      fill="#34D399"
      stroke="#4A2E1B"
      strokeWidth="3.8"
    />
    <circle cx="34.5" cy="44" r="2.3" fill="#FEF08A" />
  </svg>
);

export const SpeakerIcon: React.FC<{ className?: string; playing?: boolean }> = ({
  className = 'w-16 h-16',
  playing = false,
}) => (
  <svg viewBox="0 0 88 80" fill="none" className={className} aria-hidden="true">
    <path
      d="M14 31C14 27.2 17.1 24 21 24H31L48 11.5C51.3 9.1 56 11.4 56 15.6V64.4C56 68.6 51.3 70.9 48 68.5L31 56H21C17.1 56 14 52.8 14 49V31Z"
      fill="#FFFFFF"
      stroke="#B45309"
      strokeWidth="3.8"
      strokeLinejoin="round"
    />
    <path
      d="M64 28C69.5 33.5 69.5 46.5 64 52"
      stroke="#FFFFFF"
      strokeWidth="6"
      strokeLinecap="round"
      className={playing ? 'anim-sound-wave' : ''}
    />
    <path
      d="M72 19C81.5 29 81.5 51 72 61"
      stroke="#FFFBEB"
      strokeWidth="6"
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
    className={`${className} ${filled ? 'anim-star-pop drop-shadow-[0_3px_6px_rgba(245,158,11,0.45)]' : ''}`}
    aria-hidden="true"
  >
    <path
      d="M32 6.5L39.9 22.5L57.5 25L44.7 37.4L47.7 55L32 46.7L16.3 55L19.3 37.4L6.5 25L24.1 22.5L32 6.5Z"
      fill={filled ? 'url(#starGold)' : '#EFE6DA'}
      stroke={filled ? '#D97706' : '#D5C3AD'}
      strokeWidth="3.6"
      strokeLinejoin="round"
    />
    {filled && <circle cx="26.5" cy="23.5" r="3.4" fill="#FFFBEB" />}
    <defs>
      <linearGradient id="starGold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FEF08A" />
        <stop offset="55%" stopColor="#FACC15" />
        <stop offset="100%" stopColor="#F59E0B" />
      </linearGradient>
    </defs>
  </svg>
);

export const LockIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M16 21V15C16 10.6 19.6 7 24 7C28.4 7 32 10.6 32 15V21"
      stroke="#7C5840"
      strokeWidth="4.2"
      strokeLinecap="round"
    />
    <rect
      x="11"
      y="20"
      width="26"
      height="21"
      rx="6"
      fill="#F7EFE4"
      stroke="#7C5840"
      strokeWidth="3.8"
    />
    <circle cx="24" cy="30" r="3.2" fill="#7C5840" />
  </svg>
);

export const ReplayIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M50 32C50 41.9 41.9 50 32 50C22.1 50 14 41.9 14 32C14 22.1 22.1 14 32 14C39 14 45.1 18 48 23.8"
      stroke="#FFFFFF"
      strokeWidth="7.5"
      strokeLinecap="round"
    />
    <path
      d="M49 11V25H35"
      stroke="#FFFFFF"
      strokeWidth="7.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M14 14L34 34M34 14L14 34"
      stroke="#4A2E1B"
      strokeWidth="5"
      strokeLinecap="round"
    />
  </svg>
);

export const CheckBadgeIcon: React.FC<IconProps> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <circle cx="24" cy="24" r="20" fill="#10B981" stroke="#FFFFFF" strokeWidth="4" />
    <path
      d="M15 24.5L21.5 31L34 18"
      stroke="#FFFFFF"
      strokeWidth="5.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ShieldIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 3L4 6.5V11.8C4 16.7 7.4 20.6 12 22C16.6 20.6 20 16.7 20 11.8V6.5L12 3Z"
      fill="#10B981"
      fillOpacity="0.2"
      stroke="#059669"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path d="M8.8 12.2L11 14.4L15.4 9.8" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const FallbackItemIcon: React.FC<{ accentColor?: string; className?: string }> = ({
  accentColor = '#F59E0B',
  className = 'w-28 h-28',
}) => (
  <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
    <circle cx="60" cy="60" r="46" fill={accentColor} fillOpacity="0.18" stroke={accentColor} strokeWidth="6" />
    <path
      d="M60 32L67 48L84 50L71 61L75 78L60 69L45 78L49 61L36 50L53 48L60 32Z"
      fill={accentColor}
      stroke="#FFFFFF"
      strokeWidth="4"
      strokeLinejoin="round"
    />
  </svg>
);

export const SparkleBurst: React.FC = () => (
  <div className="confetti-layer pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    {[
      { left: '11%', top: '15%', bg: '#FACC15', delay: '0s', size: 'h-5 w-5' },
      { left: '84%', top: '13%', bg: '#38BDF8', delay: '0.08s', size: 'h-4 w-4' },
      { left: '18%', top: '76%', bg: '#FB7185', delay: '0.14s', size: 'h-4 w-4' },
      { left: '80%', top: '78%', bg: '#34D399', delay: '0.05s', size: 'h-5 w-5' },
    ].map((dot, idx) => (
      <span
        key={idx}
        className={`absolute block rounded-full anim-star-pop ${dot.size}`}
        style={{
          left: dot.left,
          top: dot.top,
          backgroundColor: dot.bg,
          animationDelay: dot.delay,
          boxShadow: `0 0 12px ${dot.bg}`,
        }}
      />
    ))}
  </div>
);

export const ConfettiLayer: React.FC = () => {
  const pieces = [
    { left: '5%', color: '#F59E0B', delay: '0s', dur: '2.7s' },
    { left: '14%', color: '#38BDF8', delay: '0.4s', dur: '3.0s' },
    { left: '25%', color: '#10B981', delay: '0.2s', dur: '2.5s' },
    { left: '36%', color: '#FB7185', delay: '0.8s', dur: '2.9s' },
    { left: '47%', color: '#FACC15', delay: '0.1s', dur: '2.6s' },
    { left: '58%', color: '#F97316', delay: '0.5s', dur: '3.1s' },
    { left: '69%', color: '#34D399', delay: '0.3s', dur: '2.8s' },
    { left: '80%', color: '#0EA5E9', delay: '0.7s', dur: '2.5s' },
    { left: '91%', color: '#FB7185', delay: '1.1s', dur: '2.9s' },
    { left: '20%', color: '#FACC15', delay: '1.3s', dur: '2.8s' },
    { left: '62%', color: '#38BDF8', delay: '1.0s', dur: '2.7s' },
    { left: '84%', color: '#F59E0B', delay: '1.4s', dur: '3.0s' },
  ];

  return (
    <div className="confetti-layer pointer-events-none fixed inset-0 overflow-hidden z-10" aria-hidden="true">
      {pieces.map((p, idx) => (
        <span
          key={idx}
          className="anim-confetti absolute top-0 block h-4 w-3 rounded-sm shadow-sm"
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
