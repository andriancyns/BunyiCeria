import React from 'react';

interface StorybookBackdropProps {
  variant?: 'home' | 'play' | 'celebrate';
}

export const StorybookBackdrop: React.FC<StorybookBackdropProps> = ({
  variant = 'home',
}) => {
  const skyBg =
    variant === 'celebrate'
      ? 'linear-gradient(180deg, #FFE4A3 0%, #FFF3D1 45%, #FFF8E7 82%, #FFE5B4 100%)'
      : variant === 'play'
        ? 'linear-gradient(180deg, #CFEFFF 0%, #EAF8FF 40%, #FFF9EE 82%, #FCEFD6 100%)'
        : 'linear-gradient(180deg, #AEE4FF 0%, #DFF5FF 42%, #FFF9EC 78%, #FFEEC8 100%)';

  const hillOpacity = variant === 'play' ? 0.55 : 1;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ background: skyBg }}
      aria-hidden="true"
    >
      {/* Rotating warm sunbeams (subtle on play, brighter on home/celebrate) */}
      <div
        className={`absolute ${
          variant === 'celebrate'
            ? 'left-1/2 top-1/2 h-[150vmax] w-[150vmax] -translate-x-1/2 -translate-y-1/2 opacity-40'
            : '-left-28 -top-28 h-[32rem] w-[32rem] opacity-45'
        }`}
      >
        <svg viewBox="0 0 200 200" className="anim-sun-spin h-full w-full">
          <g fill={variant === 'celebrate' ? '#FBBF24' : '#FDE047'} fillOpacity="0.38">
            {Array.from({ length: 12 }, (_, i) => (
              <polygon
                key={i}
                points="100,100 90,0 110,0"
                transform={`rotate(${i * 30} 100 100)`}
              />
            ))}
          </g>
        </svg>
      </div>

      {/* Warm sun disc for home & play */}
      {variant !== 'celebrate' && (
        <div className="absolute -left-14 -top-14 h-36 w-36 rounded-full bg-gradient-to-br from-yellow-200 via-amber-200 to-amber-300/60 shadow-[0_0_60px_20px_rgba(253,224,71,0.32)]" />
      )}

      {/* Drifting fluffy clouds */}
      <svg
        viewBox="0 0 200 80"
        className={`anim-cloud-a absolute left-[6%] top-[11%] w-28 sm:w-40 ${
          variant === 'play' ? 'opacity-50' : 'opacity-85'
        }`}
      >
        <path
          d="M36 62 C16 62 12 36 34 34 C40 12 78 6 94 26 C116 14 146 28 142 46 C162 46 164 62 142 62 Z"
          fill="#FFFFFF"
        />
      </svg>

      <svg
        viewBox="0 0 220 80"
        className={`anim-cloud-b absolute right-[5%] top-[18%] w-32 sm:w-48 ${
          variant === 'play' ? 'opacity-45' : 'opacity-80'
        }`}
      >
        <path
          d="M36 60 C18 60 16 38 36 36 C44 16 84 12 98 30 C118 16 154 24 156 44 C178 44 182 60 160 60 Z"
          fill="#FFFFFF"
        />
      </svg>

      {/* Subtle floating music notes on Home & Celebrate */}
      {variant !== 'play' && (
        <>
          <svg
            viewBox="0 0 40 44"
            className="anim-float-note absolute left-[12%] top-[34%] h-7 w-7 text-amber-400/70 sm:h-9 sm:w-9"
          >
            <path
              d="M14 31V9L34 4V26"
              fill="none"
              stroke="currentColor"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="9.5" cy="31" r="5.5" fill="currentColor" />
            <circle cx="29.5" cy="26" r="5.5" fill="currentColor" />
          </svg>
          <svg
            viewBox="0 0 36 44"
            className="anim-float-note absolute right-[12%] top-[36%] h-6 w-6 text-sky-400/65 sm:h-8 sm:w-8"
            style={{ animationDelay: '1.3s' }}
          >
            <path
              d="M18 31V7C24 7 29 11 30 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <circle cx="13" cy="31" r="6" fill="currentColor" />
          </svg>
        </>
      )}

      {/* Rolling soft meadow hills grounding the world */}
      <svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        style={{ opacity: hillOpacity }}
        className="absolute bottom-0 left-0 h-32 w-full sm:h-44 landscape:h-28"
      >
        {/* Back gentle hill */}
        <path
          d="M0 120 Q280 28 600 104 T1220 92 Q1340 80 1440 108 L1440 240 L0 240 Z"
          fill="#C3EBB2"
        />
        {/* Foreground lush hill */}
        <path
          d="M0 168 Q340 94 740 156 T1440 132 L1440 240 L0 240 Z"
          fill="#95D687"
        />
        {/* Tiny meadow flowers */}
        <circle cx="180" cy="182" r="7" fill="#FFFDF8" />
        <circle cx="180" cy="182" r="3" fill="#FBBF24" />
        <circle cx="420" cy="158" r="6" fill="#FDE68A" />
        <circle cx="960" cy="166" r="7" fill="#FFFDF8" />
        <circle cx="960" cy="166" r="3" fill="#FB7185" />
        <circle cx="1220" cy="176" r="6" fill="#FDE68A" />
      </svg>

      {/* Subtle warm radial grain overlay */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'radial-gradient(#4A2E1B 0.8px, transparent 0.8px)',
          backgroundSize: '18px 18px',
        }}
      />
    </div>
  );
};
