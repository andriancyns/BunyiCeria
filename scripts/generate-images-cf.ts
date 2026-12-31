import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const RAW_DIR = path.join(ROOT, 'raw-images', 'items');
const CF_MODEL = process.env.CLOUDFLARE_IMAGE_MODEL || '@cf/black-forest-labs/flux-1-schnell';

function readEnvLocal(name: string): string | undefined {
  if (process.env[name]) return process.env[name]!.trim();
  const envLocalPath = path.join(ROOT, '.env.local');
  if (!fs.existsSync(envLocalPath)) return undefined;
  const lines = fs.readFileSync(envLocalPath, 'utf-8').split(/\r?\n/);
  const re = new RegExp(`^${name}\\s*=\\s*(.+)$`);
  for (const line of lines) {
    const m = line.match(re);
    if (m) return m[1]!.trim().replace(/^["']|["']$/g, '');
  }
  return undefined;
}

const STYLE_SUFFIX =
  "2D flat hand-painted watercolor children's picture book illustration on textured paper, NOT 3D render, gentle ink dark-brown outlines, warm soft pastel shading, cute friendly toddler-safe proportions, centered uncluttered composition, flat solid pastel background, completely blank without any text, letters, numbers, labels, logos, watermarks, or borders";

const JOBS: Array<{ id: string; prompt: string }> = [
  { id: 'motorcycle', prompt: `cute cheerful cartoon toy motorcycle scooter with chunky rounded tires, bright coral-red and cream body, simple friendly round headlight, solid soft pastel sky-blue background, ${STYLE_SUFFIX}` },
  { id: 'ambulance', prompt: `cute cheerful cartoon toy ambulance with chunky rounded white body, bright red stripe, simple red cross symbol, glowing blue-and-red siren light on top, solid soft pastel sky-blue background, ${STYLE_SUFFIX}` },
  { id: 'ship', prompt: `cute cheerful cartoon toy tugboat ship with chunky rounded red cream and yellow hull and tiny puffing smokestack on a gentle small blue wave, solid soft pastel sky-blue background, ${STYLE_SUFFIX}` },
  { id: 'goat', prompt: `cute cheerful baby goat standing happily, fluffy cream-white coat, tiny curved beige horns, floppy ears, sweet smiling face, solid soft pastel warm cream background, ${STYLE_SUFFIX}` },
  { id: 'thunder', prompt: `cute friendly cartoon puffy blue-grey storm cloud (cozy and NOT scary) with a glowing bright warm yellow lightning bolt below and a few tiny raindrops, solid soft pastel lavender-blue background, ${STYLE_SUFFIX}` },
  { id: 'lion', prompt: `cute cheerful baby lion sitting happily, big fluffy golden-orange mane, warm honey-yellow fur, tiny round ears, sweet smiling face, solid soft pastel peach-cream background, ${STYLE_SUFFIX}` },
  { id: 'elephant', prompt: `cute cheerful baby elephant with soft pastel grey-blue skin, big floppy ears with warm pink insides, happy raised little trunk, tiny round feet, sweet smiling eyes, solid soft pastel mint-cream background, ${STYLE_SUFFIX}` },
  { id: 'frog', prompt: `cute cheerful baby green frog sitting on a round green lily pad, big friendly smiling eyes, rosy cheeks, plump rounded body, solid soft pastel mint-yellow background, ${STYLE_SUFFIX}` },
  { id: 'monkey', prompt: `cute cheerful baby monkey sitting playfully, warm caramel-brown fur, soft cream face and belly, big round ears, curly tail, sweet happy smile, solid soft pastel warm green-cream background, ${STYLE_SUFFIX}` },
  { id: 'owl', prompt: `cute cheerful baby owl perched on a cozy little tree branch, soft warm brown and cream feathers, big round friendly golden eyes, tiny orange beak, two tiny sparkle stars, solid soft pastel lavender-cream background, ${STYLE_SUFFIX}` },
  { id: 'bird', prompt: `cute cheerful little songbird perched on a tiny twig with two green leaves, bright sky-blue and sunny-yellow rounded feathers, tiny orange beak, happy eyes, solid soft pastel sky-cream background, ${STYLE_SUFFIX}` },
  { id: 'drum', prompt: `cute cheerful toy snare drum in bright coral-red cream and golden yellow with soft zigzag trim and two small wooden drumsticks resting on top, solid soft pastel lavender-cream background, ${STYLE_SUFFIX}` },
  { id: 'guitar', prompt: `cute cheerful small wooden acoustic ukulele-like guitar in warm honey wood and soft coral trim, simple rounded tuning pegs, angled playfully, solid soft pastel lavender-cream background, ${STYLE_SUFFIX}` },
  { id: 'piano', prompt: `cute cheerful toy mini piano in warm cream wood and soft sky-blue accents with chunky rounded white and dark keys, solid soft pastel lavender-cream background, ${STYLE_SUFFIX}` },
  { id: 'trumpet', prompt: `cute cheerful shiny golden-yellow toy trumpet with chunky rounded bell and three simple valves, tiny sparkle dots, solid soft pastel lavender-cream background, ${STYLE_SUFFIX}` },
  { id: 'bell', prompt: `cute cheerful golden hand bell with chunky rounded wooden handle and tiny gentle motion shimmer lines, solid soft pastel lavender-cream background, ${STYLE_SUFFIX}` },
  { id: 'maracas', prompt: `cute pair of colorful wooden maracas crossed playfully, warm cheerful stripes in coral yellow teal and cream, solid soft pastel lavender-cream background, ${STYLE_SUFFIX}` },
  { id: 'laugh', prompt: `cute joyful toddler character head-and-shoulders laughing happily with crinkled smiling eyes, wide cheerful open smile, rosy cheeks, solid soft pastel pink-cream background, ${STYLE_SUFFIX}` },
  { id: 'clap', prompt: `two cute rounded little child hands clapping together happily in the center with gentle warm motion burst lines, solid soft pastel pink-cream background, ${STYLE_SUFFIX}` },
  { id: 'sneeze', prompt: `cute gentle cartoon toddler face sneezing softly with scrunched cute eyes, rosy cheeks, holding a soft white tissue near the nose, tiny playful puff cloud, solid soft pastel pink-cream background, ${STYLE_SUFFIX}` },
  { id: 'whistle', prompt: `cute cheerful toddler character face whistling happily with pursed round lips, rosy cheeks, happy eyes, two tiny floating musical notes, solid soft pastel pink-cream background, ${STYLE_SUFFIX}` },
  { id: 'footsteps', prompt: `cute pair of tiny rounded barefoot toddler footprints placed diagonally with gentle playful sparkle dots, solid soft pastel pink-cream background, ${STYLE_SUFFIX}` },
  { id: 'yawn', prompt: `cute sleepy toddler character face yawning peacefully with closed cozy eyes, tiny soft rounded open mouth, small hand near chin, rosy cheeks, tiny crescent moon, solid soft pastel peach-lavender background, ${STYLE_SUFFIX}` },
];

interface CfResponse {
  success?: boolean;
  result?: { image?: string };
  errors?: Array<{ message?: string }>;
}

async function generateOne(accountId: string, token: string, job: { id: string; prompt: string }): Promise<string> {
  const url = `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${CF_MODEL}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      prompt: job.prompt,
      steps: 6,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`HTTP ${res.status}: ${errText.slice(0, 300)}`);
  }

  const contentType = res.headers.get('content-type') || '';
  fs.mkdirSync(RAW_DIR, { recursive: true });
  const outPath = path.join(RAW_DIR, `${job.id}.jpg`);

  if (contentType.includes('application/json')) {
    const data = (await res.json()) as CfResponse;
    if (!data.success || !data.result?.image) {
      throw new Error(data.errors?.[0]?.message || 'No image returned by Cloudflare Workers AI');
    }
    fs.writeFileSync(outPath, Buffer.from(data.result.image, 'base64'));
  } else {
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(outPath, buf);
  }
  return outPath;
}

async function main() {
  const accountId = readEnvLocal('CLOUDFLARE_ACCOUNT_ID');
  const token = readEnvLocal('CLOUDFLARE_API_TOKEN');
  if (!accountId || !token) {
    console.error('[generate-images-cf] Missing CLOUDFLARE_ACCOUNT_ID or CLOUDFLARE_API_TOKEN in env or .env.local.');
    process.exit(1);
  }

  const force = process.argv.includes('--force');
  const onlyArg = process.argv.find((a) => a.startsWith('--only='))?.slice('--only='.length);
  const onlySet = onlyArg ? new Set(onlyArg.split(',').map((s) => s.trim())) : null;
  const jobs = onlySet ? JOBS.filter((j) => onlySet.has(j.id)) : JOBS;

  console.log(`[generate-images-cf] Generating ${jobs.length} illustrations via ${CF_MODEL}...`);
  let ok = 0;
  let skipped = 0;
  let failed = 0;

  for (const job of jobs) {
    const outPath = path.join(RAW_DIR, `${job.id}.jpg`);
    if (!force && fs.existsSync(outPath) && fs.statSync(outPath).size > 2000) {
      skipped += 1;
      console.log(`[SKIP] ${job.id}`);
      continue;
    }

    try {
      await generateOne(accountId, token, job);
      ok += 1;
      console.log(`[OK] ${job.id} -> raw-images/items/${job.id}.jpg`);
    } catch (err) {
      failed += 1;
      console.error(`[FAIL] ${job.id}: ${(err as Error).message}`);
    }
  }

  console.log(`[generate-images-cf] Done — ${ok} generated, ${skipped} skipped, ${failed} failed.`);
  if (failed > 0) process.exit(1);
}

void main();
