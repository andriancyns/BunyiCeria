import { GAME_CONFIG } from '../config/constants.ts';

export interface PointerGuard {
  claim(pointerId: number): boolean;
  isActive(pointerId: number): boolean;
  release(pointerId: number): void;
  reset(): void;
}

export function createPointerGuard(): PointerGuard {
  let activePointerId: number | null = null;

  return {
    claim(pointerId: number): boolean {
      if (activePointerId !== null && activePointerId !== pointerId) {
        return false;
      }
      activePointerId = pointerId;
      return true;
    },
    isActive(pointerId: number): boolean {
      return activePointerId === pointerId;
    },
    release(pointerId: number): void {
      if (activePointerId === pointerId) {
        activePointerId = null;
      }
    },
    reset(): void {
      activePointerId = null;
    },
  };
}

export function createDebounceGate(windowMs: number = GAME_CONFIG.SPEAKER_DEBOUNCE_MS) {
  let lastAcceptedAt = -Infinity;
  return {
    tryPass(now: number = performance.now()): boolean {
      if (now - lastAcceptedAt < windowMs) {
        return false;
      }
      lastAcceptedAt = now;
      return true;
    },
    reset(): void {
      lastAcceptedAt = -Infinity;
    },
  };
}

export interface HoldControllerOptions {
  durationMs?: number;
  onProgress: (progress: number) => void;
  onComplete: () => void;
  onCancel?: () => void;
}

export function createHoldController(options: HoldControllerOptions) {
  const durationMs = options.durationMs ?? GAME_CONFIG.PARENT_GATE_HOLD_MS;
  let rafId: number | null = null;
  let startTime = 0;
  let holding = false;

  const stopRaf = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  const tick = (now: number) => {
    if (!holding) return;
    const elapsed = Math.max(0, now - startTime);
    const progress = Math.min(1, elapsed / durationMs);
    options.onProgress(progress);

    if (progress >= 1) {
      holding = false;
      stopRaf();
      options.onComplete();
      return;
    }
    rafId = requestAnimationFrame(tick);
  };

  return {
    start(): void {
      if (holding) return;
      holding = true;
      startTime = performance.now();
      options.onProgress(0);
      rafId = requestAnimationFrame(tick);
    },
    cancel(): void {
      if (!holding) {
        options.onProgress(0);
        return;
      }
      holding = false;
      stopRaf();
      options.onProgress(0);
      options.onCancel?.();
    },
    dispose(): void {
      holding = false;
      stopRaf();
    },
  };
}
