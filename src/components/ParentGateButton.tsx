import React, { useEffect, useRef, useState } from 'react';
import { GAME_CONFIG } from '../config/constants.ts';
import { createHoldController } from '../services/inputGuard.ts';
import { LockIcon } from './Icons.tsx';

interface ParentGateButtonProps {
  ariaLabel: string;
  onGateStart: () => void;
  onGateCancel: () => void;
  onGateComplete: () => void;
}

const RADIUS = 28;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export const ParentGateButton: React.FC<ParentGateButtonProps> = ({
  ariaLabel,
  onGateStart,
  onGateCancel,
  onGateComplete,
}) => {
  const [progress, setProgress] = useState(0);
  const activePointerIdRef = useRef<number | null>(null);
  const controllerRef = useRef<ReturnType<typeof createHoldController> | null>(null);
  const callbacksRef = useRef({ onGateStart, onGateCancel, onGateComplete });
  callbacksRef.current = { onGateStart, onGateCancel, onGateComplete };

  useEffect(() => {
    const controller = createHoldController({
      durationMs: GAME_CONFIG.PARENT_GATE_HOLD_MS,
      onProgress: (p) => setProgress(p),
      onComplete: () => {
        activePointerIdRef.current = null;
        setProgress(0);
        callbacksRef.current.onGateComplete();
      },
      onCancel: () => {
        activePointerIdRef.current = null;
        callbacksRef.current.onGateCancel();
      },
    });
    controllerRef.current = controller;

    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        activePointerIdRef.current = null;
        controller.cancel();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      controller.dispose();
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if (activePointerIdRef.current !== null && activePointerIdRef.current !== e.pointerId) {
      return;
    }
    activePointerIdRef.current = e.pointerId;
    callbacksRef.current.onGateStart();
    controllerRef.current?.start();
  };

  const handleCancel = (e?: React.PointerEvent<HTMLButtonElement>) => {
    if (e && activePointerIdRef.current !== null && e.pointerId !== activePointerIdRef.current) {
      return;
    }
    activePointerIdRef.current = null;
    controllerRef.current?.cancel();
  };

  const dashOffset = CIRCUMFERENCE * (1 - progress);

  return (
    <button
      type="button"
      data-testid="btn-parent-gate"
      aria-label={ariaLabel}
      onPointerDown={handlePointerDown}
      onPointerUp={handleCancel}
      onPointerCancel={handleCancel}
      onPointerLeave={handleCancel}
      onContextMenu={(e) => e.preventDefault()}
      className="game-surface relative flex h-24 w-24 items-center justify-center rounded-full focus-visible:outline-sky-600"
    >
      <span className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-slate-300 bg-white/85 shadow-sm transition-transform active:scale-95">
        <svg
          viewBox="0 0 68 68"
          className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
          aria-hidden="true"
        >
          <circle
            cx="34"
            cy="34"
            r={RADIUS}
            fill="none"
            stroke="#E2E8F0"
            strokeWidth="5"
          />
          {progress > 0 && (
            <circle
              cx="34"
              cy="34"
              r={RADIUS}
              fill="none"
              stroke="#0284C7"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
            />
          )}
        </svg>
        <LockIcon className="h-7 w-7" />
      </span>
    </button>
  );
};
