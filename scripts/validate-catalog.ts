import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { GAME_CONFIG } from '../src/config/constants.ts';
import {
  CatalogSchema,
  collectCatalogAssetPaths,
  validateCatalogIntegrity,
} from '../src/core/catalogSchema.ts';

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  totalAssetBytes: number;
  assetCount: number;
}

function getFileSizeOrNull(fullPath: string): number | null {
  try {
    const stat = fs.statSync(fullPath);
    return stat.isFile() ? stat.size : null;
  } catch {
    return null;
  }
}

export function validateCatalogOnDisk(rootDir: string): ValidationResult {
  const publicDir = path.join(rootDir, 'public');
  const catalogPath = path.join(publicDir, 'catalog.json');
  const errors: string[] = [];

  if (!fs.existsSync(catalogPath)) {
    return {
      valid: false,
      errors: [`Missing catalog file: ${catalogPath}`],
      totalAssetBytes: 0,
      assetCount: 0,
    };
  }

  let rawJson: unknown;
  try {
    rawJson = JSON.parse(fs.readFileSync(catalogPath, 'utf-8'));
  } catch (err) {
    return {
      valid: false,
      errors: [`Invalid JSON in catalog.json: ${(err as Error).message}`],
      totalAssetBytes: 0,
      assetCount: 0,
    };
  }

  const parsed = CatalogSchema.safeParse(rawJson);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      errors.push(`Schema error at "${issue.path.join('.')}": ${issue.message}`);
    }
    return {
      valid: false,
      errors,
      totalAssetBytes: 0,
      assetCount: 0,
    };
  }

  const catalog = parsed.data;
  errors.push(...validateCatalogIntegrity(catalog));

  const assetGroups = collectCatalogAssetPaths(catalog);
  const seenPaths = new Set<string>();
  let totalAssetBytes = 0;

  const checkFile = (relWebPath: string, kind: 'image' | 'sfx' | 'vo') => {
    if (seenPaths.has(relWebPath)) return;
    seenPaths.add(relWebPath);

    const diskPath = path.join(publicDir, relWebPath.replace(/^\/+/, ''));
    const size = getFileSizeOrNull(diskPath);
    if (size === null) {
      errors.push(`Missing ${kind} asset: ${relWebPath}`);
      return;
    }

    totalAssetBytes += size;
    const ext = path.extname(diskPath).toLowerCase();

    if (kind === 'image') {
      if (ext === '.svg' && size > GAME_CONFIG.MAX_SVG_BYTES) {
        errors.push(`SVG too large (${size}B > ${GAME_CONFIG.MAX_SVG_BYTES}B): ${relWebPath}`);
      } else if (ext === '.webp' && size > GAME_CONFIG.MAX_WEBP_BYTES) {
        errors.push(`WebP too large (${size}B > ${GAME_CONFIG.MAX_WEBP_BYTES}B): ${relWebPath}`);
      }
    } else if (kind === 'sfx' && size > GAME_CONFIG.MAX_SFX_BYTES) {
      errors.push(`SFX too large (${size}B > ${GAME_CONFIG.MAX_SFX_BYTES}B): ${relWebPath}`);
    } else if (kind === 'vo' && size > GAME_CONFIG.MAX_VO_BYTES) {
      errors.push(`VO too large (${size}B > ${GAME_CONFIG.MAX_VO_BYTES}B): ${relWebPath}`);
    }
  };

  for (const p of assetGroups.categories) checkFile(p, 'image');
  for (const p of assetGroups.items) checkFile(p, 'image');
  for (const p of assetGroups.sfx) checkFile(p, 'sfx');
  for (const p of assetGroups.vo) checkFile(p, 'vo');
  for (const p of assetGroups.system) checkFile(p, 'vo');

  const budgetBytes = GAME_CONFIG.ASSET_BUNDLE_BUDGET_MB * 1024 * 1024;
  if (totalAssetBytes > budgetBytes) {
    errors.push(
      `Total asset bundle exceeds budget (${(totalAssetBytes / 1024 / 1024).toFixed(2)} MB > ${GAME_CONFIG.ASSET_BUNDLE_BUDGET_MB} MB)`,
    );
  }

  return {
    valid: errors.length === 0,
    errors,
    totalAssetBytes,
    assetCount: seenPaths.size,
  };
}

const isMain =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isMain) {
  const result = validateCatalogOnDisk(process.cwd());
  const mb = (result.totalAssetBytes / 1024 / 1024).toFixed(2);
  if (!result.valid) {
    console.error(`[validate-catalog] FAILED with ${result.errors.length} error(s):`);
    for (const err of result.errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }
  console.log(
    `[validate-catalog] OK — ${result.assetCount} assets verified, total ${mb} MB / ${GAME_CONFIG.ASSET_BUNDLE_BUDGET_MB} MB budget.`,
  );
}
