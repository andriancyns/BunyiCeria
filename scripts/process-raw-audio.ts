import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { GAME_CONFIG } from '../src/config/constants.ts';

const ROOT = process.cwd();
const RAW_DIR = path.join(ROOT, 'raw-audio');
const OUT_DIR = path.join(ROOT, 'public/assets/audio');

const SUPPORTED_EXTS = new Set(['.wav', '.mp3', '.ogg', '.m4a', '.flac', '.aiff', '.aac', '.webm']);

interface SlotRule {
  maxDurationSec: number;
  maxBytes: number;
  fadeOutSec: number;
  trimSilence: boolean;
}

function getSlotRule(relTarget: string): SlotRule {
  if (relTarget.startsWith('sfx/')) {
    return {
      maxDurationSec: 3.0,
      maxBytes: GAME_CONFIG.MAX_SFX_BYTES,
      fadeOutSec: 0.12,
      trimSilence: true,
    };
  }
  if (relTarget === 'system/ui_tap.mp3') {
    return {
      maxDurationSec: 0.35,
      maxBytes: GAME_CONFIG.MAX_VO_BYTES,
      fadeOutSec: 0.04,
      trimSilence: true,
    };
  }
  if (relTarget === 'system/wrong_soft.mp3') {
    return {
      maxDurationSec: 0.9,
      maxBytes: GAME_CONFIG.MAX_VO_BYTES,
      fadeOutSec: 0.08,
      trimSilence: true,
    };
  }
  if (relTarget === 'system/correct.mp3') {
    return {
      maxDurationSec: 1.5,
      maxBytes: GAME_CONFIG.MAX_VO_BYTES,
      fadeOutSec: 0.12,
      trimSilence: true,
    };
  }
  if (relTarget === 'system/round_complete.mp3') {
    return {
      maxDurationSec: 2.5,
      maxBytes: GAME_CONFIG.MAX_VO_BYTES,
      fadeOutSec: 0.18,
      trimSilence: true,
    };
  }
  // VO item or system VO
  return {
    maxDurationSec: 2.5,
    maxBytes: GAME_CONFIG.MAX_VO_BYTES,
    fadeOutSec: 0.1,
    trimSilence: true,
  };
}

function walkFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (SUPPORTED_EXTS.has(ext)) {
        results.push(full);
      }
    }
  }
  return results.sort();
}

function getDurationSec(filePath: string): number {
  const out = execFileSync(
    'ffprobe',
    [
      '-v',
      'error',
      '-show_entries',
      'format=duration',
      '-of',
      'default=noprint_wrappers=1:nokey=1',
      filePath,
    ],
    { encoding: 'utf-8' },
  ).trim();
  const num = Number.parseFloat(out);
  return Number.isFinite(num) && num > 0 ? num : 1.0;
}

function encodeNormalizedMp3(
  inputPath: string,
  outputPath: string,
  rule: SlotRule,
  bitrateKbps: number,
  sampleRate: number,
): number {
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  const filters: string[] = [];

  if (rule.trimSilence) {
    filters.push('silenceremove=start_periods=1:start_duration=0.02:start_threshold=-45dB');
  }

  // Cap duration gently before fade-out & loudness normalization
  const targetFadeStart = Math.max(0.05, rule.maxDurationSec - rule.fadeOutSec);
  filters.push('loudnorm=I=-16:TP=-1.5:LRA=11');
  filters.push('afade=t=in:st=0:d=0.02');
  filters.push(`afade=t=out:st=${targetFadeStart.toFixed(2)}:d=${rule.fadeOutSec.toFixed(2)}`);

  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-v',
      'error',
      '-i',
      inputPath,
      '-t',
      rule.maxDurationSec.toFixed(2),
      '-af',
      filters.join(','),
      '-ac',
      '1',
      '-ar',
      String(sampleRate),
      '-b:a',
      `${bitrateKbps}k`,
      '-map_metadata',
      '-1',
      outputPath,
    ],
    { stdio: 'pipe' },
  );

  // If actual audio is shorter than maxDurationSec, ensure clean end fade
  const actualDuration = getDurationSec(outputPath);
  if (actualDuration < rule.maxDurationSec - 0.15 && actualDuration > rule.fadeOutSec + 0.08) {
    const tmpOut = `${outputPath}.fade.mp3`;
    const fadeStart = Math.max(0.03, actualDuration - Math.min(rule.fadeOutSec, actualDuration * 0.25));
    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-v',
        'error',
        '-i',
        outputPath,
        '-af',
        `afade=t=out:st=${fadeStart.toFixed(2)}:d=${Math.min(rule.fadeOutSec, 0.12).toFixed(2)}`,
        '-ac',
        '1',
        '-ar',
        String(sampleRate),
        '-b:a',
        `${bitrateKbps}k`,
        '-map_metadata',
        '-1',
        tmpOut,
      ],
      { stdio: 'pipe' },
    );
    fs.renameSync(tmpOut, outputPath);
  }

  return fs.statSync(outputPath).size;
}

function main() {
  const dryRun = process.argv.includes('--dry-run');

  if (!fs.existsSync(RAW_DIR)) {
    fs.mkdirSync(path.join(RAW_DIR, 'sfx'), { recursive: true });
    fs.mkdirSync(path.join(RAW_DIR, 'vo', 'id'), { recursive: true });
    fs.mkdirSync(path.join(RAW_DIR, 'vo', 'en'), { recursive: true });
    fs.mkdirSync(path.join(RAW_DIR, 'system', 'id'), { recursive: true });
    fs.mkdirSync(path.join(RAW_DIR, 'system', 'en'), { recursive: true });
    console.log('[process-audio] Created empty raw-audio/ folder tree.');
    console.log('  Drop raw WAV/MP3/OGG/M4A files into raw-audio/{sfx,vo/id,vo/en,system,system/id,system/en}/');
    console.log('  matching the exact names in public/catalog.json, then run: pnpm run process:audio');
    return;
  }

  const files = walkFiles(RAW_DIR);
  if (files.length === 0) {
    console.log('[process-audio] No audio files found in raw-audio/. See AUDIO-SOURCING.md for slot names.');
    return;
  }

  let processed = 0;
  let failed = 0;

  for (const inputPath of files) {
    const relFromRaw = path.relative(RAW_DIR, inputPath);
    const parsed = path.parse(relFromRaw);
    const relTarget = path.join(parsed.dir, `${parsed.name}.mp3`).replace(/\\/g, '/');
    const outputPath = path.join(OUT_DIR, relTarget);
    const rule = getSlotRule(relTarget);

    if (dryRun) {
      console.log(`[dry-run] ${relFromRaw} -> public/assets/audio/${relTarget} (max ${rule.maxDurationSec}s, ${Math.round(rule.maxBytes / 1024)}KB)`);
      processed += 1;
      continue;
    }

    try {
      // Try 96k -> 80k -> 64k (mono 44.1kHz -> 22.05kHz) to maximize clarity within PRD size budget
      const profiles: Array<[number, number]> = [
        [96, 44100],
        [80, 44100],
        [64, 44100],
        [64, 22050],
      ];
      let finalSize = 0;
      let chosen = profiles[0]!;
      for (const [br, sr] of profiles) {
        finalSize = encodeNormalizedMp3(inputPath, outputPath, rule, br, sr);
        chosen = [br, sr];
        if (finalSize <= rule.maxBytes) break;
      }

      const kb = (finalSize / 1024).toFixed(1);
      const status = finalSize <= rule.maxBytes ? 'OK' : 'OVER_BUDGET';
      console.log(`[process-audio] ${status} ${relTarget} — ${kb} KB (${chosen[0]}kbps, ${chosen[1]}Hz, -16 LUFS)`);
      if (finalSize > rule.maxBytes) {
        failed += 1;
      } else {
        processed += 1;
      }
    } catch (err) {
      console.error(`[process-audio] ERROR ${relFromRaw}:`, (err as Error).message);
      failed += 1;
    }
  }

  console.log(`[process-audio] Done — ${processed} processed, ${failed} warning(s)/error(s).`);
  if (!dryRun) {
    console.log('[process-audio] Next step: run "pnpm run validate:catalog" to verify all 73 assets.');
  }
  if (failed > 0) process.exit(1);
}

main();
