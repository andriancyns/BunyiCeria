import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const RAW_DIR = path.join(ROOT, 'raw-audio');

const GEMINI_MODEL = process.env.GEMINI_TTS_MODEL || 'gemini-2.5-flash-preview-tts';
const GEMINI_VOICE = process.env.GEMINI_TTS_VOICE || 'Aoede';

function loadApiKey(): string | undefined {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY.trim();
  const envLocalPath = path.join(ROOT, '.env.local');
  if (fs.existsSync(envLocalPath)) {
    const lines = fs.readFileSync(envLocalPath, 'utf-8').split(/\r?\n/);
    for (const line of lines) {
      const match = line.match(/^GEMINI_API_KEY\s*=\s*(.+)$/);
      if (match) {
        return match[1]!.trim().replace(/^["']|["']$/g, '');
      }
    }
  }
  return undefined;
}

interface VoJob {
  relPath: string;
  prompt: string;
  text: string;
}

const JOBS: VoJob[] = [
  {
    relPath: 'system/id/prompt_guess.mp3',
    text: 'Suara apa ini?',
    prompt:
      'Ucapkan dengan suara hangat, ceria, lembut, dan natural seperti ibu/kakak yang sedang bermain tebak suara dengan balita. Jangan kaku atau cepat. Ucapkan saja kalimat ini: "Suara apa ini?"',
  },
  {
    relPath: 'system/en/prompt_guess.mp3',
    text: 'What sound is this?',
    prompt:
      'Say this warmly, cheerfully, gently, and naturally like a kind parent playing a guessing game with a toddler. Do not sound robotic. Only speak this phrase: "What sound is this?"',
  },
  {
    relPath: 'system/id/correct_1.mp3',
    text: 'Benar!',
    prompt:
      'Ucapkan dengan suara hangat, gembira, dan penuh semangat ringan untuk memuji balita yang menjawab benar. Pendek dan natural. Ucapkan saja: "Benar!"',
  },
  {
    relPath: 'system/en/correct_1.mp3',
    text: 'Correct!',
    prompt:
      'Say this warmly, happily, and encouragingly to praise a toddler who guessed right. Short and natural. Only speak: "Correct!"',
  },
  {
    relPath: 'system/id/correct_2.mp3',
    text: 'Hebat!',
    prompt:
      'Ucapkan dengan suara hangat, ceria, dan penuh pujian lembut untuk balita. Pendek dan natural. Ucapkan saja: "Hebat!"',
  },
  {
    relPath: 'system/en/correct_2.mp3',
    text: 'Great job!',
    prompt:
      'Say this warmly, cheerfully, and encouragingly to praise a toddler. Short and natural. Only speak: "Great job!"',
  },
  {
    relPath: 'system/id/try_again.mp3',
    text: 'Bukan, coba lagi!',
    prompt:
      'Ucapkan dengan suara lembut, ramah, sabar, dan tidak memarahi untuk mengajak balita mencoba lagi. Natural dan hangat. Ucapkan saja: "Bukan, coba lagi!"',
  },
  {
    relPath: 'system/en/try_again.mp3',
    text: 'Not quite, try again!',
    prompt:
      'Say this gently, warmly, patiently, and encouragingly to invite a toddler to try again. Natural and friendly. Only speak: "Not quite, try again!"',
  },
  {
    relPath: 'system/id/round_complete.mp3',
    text: 'Hebat! Semua bintang penuh!',
    prompt:
      'Ucapkan dengan suara hangat, senang, dan merayakan pencapaian balita dengan lembut. Natural dan tidak berlebihan. Ucapkan saja: "Hebat! Semua bintang penuh!"',
  },
  {
    relPath: 'system/en/round_complete.mp3',
    text: 'Yay! All stars complete!',
    prompt:
      'Say this warmly, joyfully, and gently celebrating a toddler finishing a round. Natural and friendly. Only speak: "Yay! All stars complete!"',
  },
];

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        inlineData?: {
          mimeType?: string;
          data?: string;
        };
      }>;
    };
  }>;
  error?: { message?: string };
}

async function synthesizeToMp3(apiKey: string, job: VoJob, outPath: string): Promise<void> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: job.prompt }] }],
      generationConfig: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {
              voiceName: GEMINI_VOICE,
            },
          },
        },
      },
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`HTTP ${response.status}: ${errText.slice(0, 300)}`);
  }

  const data = (await response.json()) as GeminiResponse;
  const inlineData = data.candidates?.[0]?.content?.parts?.[0]?.inlineData;
  if (!inlineData?.data) {
    throw new Error(data.error?.message || 'No inline audio data returned by Gemini TTS');
  }

  const pcmBuffer = Buffer.from(inlineData.data, 'base64');
  const mimeType = inlineData.mimeType || 'audio/pcm;rate=24000';
  const rateMatch = mimeType.match(/rate=(\d+)/);
  const sampleRate = rateMatch ? rateMatch[1]! : '24000';

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const tmpPcm = `${outPath}.pcm`;
  fs.writeFileSync(tmpPcm, pcmBuffer);
  try {
    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-v',
        'error',
        '-f',
        's16le',
        '-ar',
        sampleRate,
        '-ac',
        '1',
        '-i',
        tmpPcm,
        '-codec:a',
        'libmp3lame',
        '-b:a',
        '96k',
        '-ar',
        '44100',
        outPath,
      ],
      { stdio: 'pipe' },
    );
  } finally {
    if (fs.existsSync(tmpPcm)) fs.unlinkSync(tmpPcm);
  }
}

async function main() {
  const force = process.argv.includes('--force');
  const apiKey = loadApiKey();

  if (!apiKey) {
    console.error('[generate-vo-tts] Missing GEMINI_API_KEY.');
    console.error('  Add GEMINI_API_KEY=... to .env.local or pass it in the environment:');
    console.error('  GEMINI_API_KEY=your_key pnpm run generate:vo -- --force');
    process.exit(1);
  }

  console.log(
    `[generate-vo-tts] Generating ${JOBS.length} system VO clips via Gemini TTS (${GEMINI_MODEL}, voice=${GEMINI_VOICE})...`,
  );

  let ok = 0;
  let failed = 0;

  for (const job of JOBS) {
    const outPath = path.join(RAW_DIR, job.relPath);
    if (!force && fs.existsSync(outPath) && fs.statSync(outPath).size > 2000) {
      ok += 1;
      console.log(`[SKIP] ${job.relPath} (already exists; use --force to overwrite)`);
      continue;
    }

    let lastErr = '';
    let success = false;
    for (let attempt = 1; attempt <= 3; attempt += 1) {
      try {
        await synthesizeToMp3(apiKey, job, outPath);
        success = true;
        break;
      } catch (err) {
        lastErr = (err as Error).message;
      }
    }

    if (success) {
      ok += 1;
      console.log(`[OK] ${job.relPath} ("${job.text}")`);
    } else {
      failed += 1;
      console.error(`[FAIL] ${job.relPath}:`, lastErr);
    }
  }

  console.log(`[generate-vo-tts] Done — ${ok}/${JOBS.length} generated, ${failed} failed.`);
  if (failed > 0) process.exit(1);
  console.log('[generate-vo-tts] Next step: pnpm run process:audio');
}

void main();
