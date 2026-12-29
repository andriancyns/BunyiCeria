import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { GAME_CONFIG } from '../src/config/constants.ts';

const ROOT = process.cwd();
const RAW_DIR = path.join(ROOT, 'raw-images');
const OUT_DIR = path.join(ROOT, 'public/assets');

function walkPngs(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkPngs(full));
    else if (entry.isFile() && /\.(png|jpe?g|webp)$/i.test(entry.name)) results.push(full);
  }
  return results.sort();
}

function main() {
  const files = walkPngs(RAW_DIR);
  if (files.length === 0) {
    console.log('[convert-webp] No source images found in raw-images/.');
    return;
  }

  let ok = 0;
  let failed = 0;

  for (const src of files) {
    const rel = path.relative(RAW_DIR, src);
    const parsed = path.parse(rel);
    const outRel = path.join(parsed.dir, `${parsed.name}.webp`).replace(/\\/g, '/');
    const dest = path.join(OUT_DIR, outRel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });

    let size = 0;
    let chosenQ = 82;
    for (const q of [82, 74, 66, 58, 50, 42]) {
      execFileSync(
        'cwebp',
        ['-quiet', '-q', String(q), '-resize', '512', '512', src, '-o', dest],
        { stdio: 'pipe' },
      );
      size = fs.statSync(dest).size;
      chosenQ = q;
      if (size <= GAME_CONFIG.MAX_WEBP_BYTES) break;
    }

    const kb = (size / 1024).toFixed(1);
    if (size <= GAME_CONFIG.MAX_WEBP_BYTES) {
      ok += 1;
      console.log(`[convert-webp] OK ${outRel} — ${kb} KB (512x512, q=${chosenQ})`);
    } else {
      failed += 1;
      console.error(`[convert-webp] OVER_BUDGET ${outRel} — ${kb} KB > 60 KB`);
    }
  }

  console.log(`[convert-webp] Done — ${ok} ok, ${failed} over budget.`);
  if (failed > 0) process.exit(1);
}

main();
