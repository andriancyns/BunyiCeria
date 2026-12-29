import { GAME_CONFIG } from '../config/constants.ts';
import type { AudioClip, Catalog } from '../core/catalogSchema.ts';
import { collectCatalogAssetPaths } from '../core/catalogSchema.ts';

export interface PlayResult {
  completed: boolean;
  cancelled: boolean;
  durationMs: number;
}

type AudioContextCtor = typeof AudioContext;

function getAudioContextConstructor(): AudioContextCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    AudioContext?: AudioContextCtor;
    webkitAudioContext?: AudioContextCtor;
  };
  return win.AudioContext ?? win.webkitAudioContext ?? null;
}

class AudioController {
  private ctx: AudioContext | null = null;
  private bufferCache = new Map<string, AudioBuffer>();
  private inFlight = new Map<string, Promise<AudioBuffer | null>>();
  private activeSource: AudioBufferSourceNode | null = null;
  private activeTimeout: ReturnType<typeof setTimeout> | null = null;
  private activeCancelResolve: (() => void) | null = null;
  private currentSeqId = 0;

  private ensureContext(): AudioContext | null {
    if (this.ctx) return this.ctx;
    const Ctor = getAudioContextConstructor();
    if (!Ctor) return null;
    try {
      this.ctx = new Ctor();
      return this.ctx;
    } catch {
      return null;
    }
  }

  public unlock(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended' || (ctx.state as string) === 'interrupted') {
      void ctx.resume().catch(() => {
        // Ignore resume rejection if triggered outside user gesture
      });
    }
  }

  public setActiveSeqId(seqId: number): void {
    if (seqId !== this.currentSeqId) {
      this.currentSeqId = seqId;
      this.stopActivePlayback();
    }
  }

  public nextSeqId(): number {
    this.currentSeqId += 1;
    this.stopActivePlayback();
    return this.currentSeqId;
  }

  public getActiveSeqId(): number {
    return this.currentSeqId;
  }

  public stopAll(): void {
    this.currentSeqId += 1;
    this.stopActivePlayback();
  }

  private stopActivePlayback(): void {
    if (this.activeTimeout !== null) {
      clearTimeout(this.activeTimeout);
      this.activeTimeout = null;
    }
    if (this.activeSource) {
      try {
        this.activeSource.onended = null;
        this.activeSource.stop();
        this.activeSource.disconnect();
      } catch {
        // Node may already have stopped
      }
      this.activeSource = null;
    }
    if (this.activeCancelResolve) {
      const resolve = this.activeCancelResolve;
      this.activeCancelResolve = null;
      resolve();
    }
  }

  public async loadBuffer(src: string): Promise<AudioBuffer | null> {
    const cached = this.bufferCache.get(src);
    if (cached) return cached;

    const pending = this.inFlight.get(src);
    if (pending) return pending;

    const task = (async (): Promise<AudioBuffer | null> => {
      const ctx = this.ensureContext();
      if (!ctx) return null;
      try {
        const response = await fetch(src);
        if (!response.ok) return null;
        const arrayBuffer = await response.arrayBuffer();
        const decoded = await ctx.decodeAudioData(arrayBuffer);
        this.bufferCache.set(src, decoded);
        return decoded;
      } catch (err) {
        if (import.meta.env.DEV) {
          console.warn(`[audioController] Failed to decode "${src}":`, err);
        }
        return null;
      } finally {
        this.inFlight.delete(src);
      }
    })();

    this.inFlight.set(src, task);
    return task;
  }

  public async preloadCatalog(catalog: Catalog): Promise<void> {
    const groups = collectCatalogAssetPaths(catalog);
    await Promise.allSettled(groups.system.map((src) => this.loadBuffer(src)));
    const rest = [...groups.sfx, ...groups.vo];
    // Load remaining buffers gently in background batches
    const batchSize = 6;
    for (let i = 0; i < rest.length; i += batchSize) {
      const slice = rest.slice(i, i + batchSize);
      await Promise.allSettled(slice.map((src) => this.loadBuffer(src)));
    }
  }

  public async playClip(clip: AudioClip, seqId: number): Promise<PlayResult> {
    if (seqId !== this.currentSeqId) {
      return { completed: false, cancelled: true, durationMs: 0 };
    }

    const ctx = this.ensureContext();
    if (!ctx) {
      return { completed: false, cancelled: false, durationMs: 0 };
    }

    if (ctx.state === 'suspended' || (ctx.state as string) === 'interrupted') {
      try {
        await Promise.race([
          ctx.resume(),
          new Promise<void>((resolve) => setTimeout(resolve, 250)),
        ]);
      } catch {
        // Continue gracefully; anti-deadlock safeguard prevents stuck state
      }
    }

    const buffer = await this.loadBuffer(clip.src);
    if (seqId !== this.currentSeqId) {
      return { completed: false, cancelled: true, durationMs: 0 };
    }
    if (!buffer) {
      return { completed: false, cancelled: false, durationMs: 0 };
    }

    if (ctx.state !== 'running') {
      return {
        completed: false,
        cancelled: false,
        durationMs: Math.round(buffer.duration * 1000),
      };
    }

    this.stopActivePlayback();

    const durationMs = Math.round(buffer.duration * 1000);
    const timeoutMs = Math.min(GAME_CONFIG.AUDIO_PLAY_TIMEOUT_MS, Math.max(durationMs + 400, 1000));

    return new Promise<PlayResult>((resolve) => {
      let settled = false;
      const finish = (completed: boolean, cancelled: boolean) => {
        if (settled) return;
        settled = true;
        if (this.activeTimeout !== null) {
          clearTimeout(this.activeTimeout);
          this.activeTimeout = null;
        }
        if (this.activeSource === source) {
          this.activeSource = null;
        }
        if (this.activeCancelResolve === onCancel) {
          this.activeCancelResolve = null;
        }
        try {
          source.onended = null;
          source.disconnect();
          gainNode.disconnect();
        } catch {
          // Safe cleanup
        }
        resolve({ completed, cancelled, durationMs });
      };

      const onCancel = () => finish(false, true);
      const source = ctx.createBufferSource();
      const gainNode = ctx.createGain();
      source.buffer = buffer;
      gainNode.gain.value = Math.min(
        GAME_CONFIG.MAX_SAFE_GAIN,
        Math.max(GAME_CONFIG.MIN_SAFE_GAIN, clip.gain ?? 1.0),
      );
      source.connect(gainNode);
      gainNode.connect(ctx.destination);

      this.activeSource = source;
      this.activeCancelResolve = onCancel;

      source.onended = () => finish(true, false);
      this.activeTimeout = setTimeout(() => {
        finish(false, false);
      }, timeoutMs);

      try {
        source.start(0);
      } catch {
        finish(false, false);
      }
    });
  }

  public async playSequence(clips: readonly AudioClip[], seqId: number): Promise<PlayResult> {
    let totalDurationMs = 0;
    for (const clip of clips) {
      if (seqId !== this.currentSeqId) {
        return { completed: false, cancelled: true, durationMs: totalDurationMs };
      }
      const res = await this.playClip(clip, seqId);
      totalDurationMs += res.durationMs;
      if (res.cancelled) {
        return { completed: false, cancelled: true, durationMs: totalDurationMs };
      }
    }
    return { completed: true, cancelled: false, durationMs: totalDurationMs };
  }
}

export const audioController = new AudioController();
