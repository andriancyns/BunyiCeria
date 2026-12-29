import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const RAW_DIR = path.resolve(process.cwd(), 'raw-audio');

const EDGE_TTS_BIN = fs.existsSync('/Users/andriancyns/Library/Python/3.9/bin/edge-tts')
  ? '/Users/andriancyns/Library/Python/3.9/bin/edge-tts'
  : 'edge-tts';

const VOICE_ID = 'id-ID-GadisNeural';
const VOICE_EN = 'en-US-AnaNeural';

interface VoJob {
  relPath: string;
  voice: string;
  text: string;
  rate?: string;
}

const ITEM_SCRIPTS: Array<{ id: string; idText: string; enText: string }> = [
  { id: 'cat', idText: 'Ini kucing! Meong!', enText: "It's a cat! Meow!" },
  { id: 'dog', idText: 'Ini anjing! Guk guk!', enText: "It's a dog! Woof woof!" },
  { id: 'rooster', idText: 'Ini ayam! Kukuruyuk!', enText: "It's a rooster! Cock-a-doodle-doo!" },
  { id: 'cow', idText: 'Ini sapi! Mooo!', enText: "It's a cow! Moo!" },
  { id: 'duck', idText: 'Ini bebek! Kwek kwek!', enText: "It's a duck! Quack quack!" },
  { id: 'goat', idText: 'Ini kambing! Mbeek!', enText: "It's a goat! Baa baa!" },
  { id: 'lion', idText: 'Ini singa! Roaar!', enText: "It's a lion! Roar!" },
  { id: 'elephant', idText: 'Ini gajah! Preeet!', enText: "It's an elephant! Trumpet!" },
  { id: 'frog', idText: 'Ini katak! Krok krok!', enText: "It's a frog! Ribbit ribbit!" },
  { id: 'monkey', idText: 'Ini monyet! Uu aa aa!', enText: "It's a monkey! Ooh ooh aah!" },
  { id: 'owl', idText: 'Ini burung hantu! Huu huu!', enText: "It's an owl! Hoot hoot!" },
  { id: 'bird', idText: 'Ini burung! Cuit cuit!', enText: "It's a bird! Tweet tweet!" },
  { id: 'car', idText: 'Ini mobil! Tin tin!', enText: "It's a car! Beep beep!" },
  { id: 'train', idText: 'Ini kereta api! Tut tut!', enText: "It's a train! Choo choo!" },
  { id: 'airplane', idText: 'Ini pesawat! Wuuush!', enText: "It's an airplane! Zoom!" },
  { id: 'motorcycle', idText: 'Ini motor! Brmm brmm!', enText: "It's a motorcycle! Vroom vroom!" },
  { id: 'ambulance', idText: 'Ini ambulans! Ninu ninu!', enText: "It's an ambulance! Wee-woo!" },
  { id: 'ship', idText: 'Ini kapal laut! Tuut!', enText: "It's a ship! Toot toot!" },
  { id: 'rain', idText: 'Ini hujan! Tik tik!', enText: "It's rain! Pitter-patter!" },
  { id: 'doorbell', idText: 'Ini bel pintu! Ding dong!', enText: "It's a doorbell! Ding dong!" },
  { id: 'alarm_clock', idText: 'Ini jam beker! Kring kring!', enText: "It's an alarm clock! Ring ring!" },
  { id: 'telephone', idText: 'Ini telepon! Halo!', enText: "It's a telephone! Ring, hello!" },
  { id: 'ocean_waves', idText: 'Ini ombak pantai! Syuuur!', enText: "It's ocean waves! Whoosh!" },
  { id: 'thunder', idText: 'Ini guntur! Gledek!', enText: "It's thunder! Rumble!" },
  { id: 'drum', idText: 'Ini drum! Dum dum!', enText: "It's a drum! Boom boom!" },
  { id: 'guitar', idText: 'Ini gitar! Jreng jreng!', enText: "It's a guitar! Strum strum!" },
  { id: 'piano', idText: 'Ini piano! Ting ting!', enText: "It's a piano! Plink plink!" },
  { id: 'trumpet', idText: 'Ini terompet! Preeet!', enText: "It's a trumpet! Ta-da!" },
  { id: 'bell', idText: 'Ini lonceng! Teng teng!', enText: "It's a bell! Ding ding!" },
  { id: 'maracas', idText: 'Ini marakas! Cak cak!', enText: "It's maracas! Shake shake!" },
  { id: 'laugh', idText: 'Ini tertawa! Hahaha!', enText: "That's laughing! Hahaha!" },
  { id: 'clap', idText: 'Ini tepuk tangan! Prok prok!', enText: "That's clapping! Clap clap!" },
  { id: 'sneeze', idText: 'Ini bersin! Hachim!', enText: "That's a sneeze! Achoo!" },
  { id: 'whistle', idText: 'Ini siulan! Fiuut!', enText: "That's whistling! Tweet!" },
  { id: 'footsteps', idText: 'Ini langkah kaki! Tap tap!', enText: "Those are footsteps! Tap tap!" },
  { id: 'yawn', idText: 'Ini menguap! Hoaaam!', enText: "That's a yawn! Big stretch!" },
];

const jobs: VoJob[] = [
  // System VO (id & en)
  { relPath: 'system/id/prompt_guess.mp3', voice: VOICE_ID, text: 'Suara apa ini?' },
  { relPath: 'system/en/prompt_guess.mp3', voice: VOICE_EN, text: 'What sound is this?' },
  { relPath: 'system/id/try_again.mp3', voice: VOICE_ID, text: 'Yuk coba lagi!' },
  { relPath: 'system/en/try_again.mp3', voice: VOICE_EN, text: 'Try again!' },
  { relPath: 'system/id/round_complete.mp3', voice: VOICE_ID, text: 'Hebat! Semua bintang penuh!' },
  { relPath: 'system/en/round_complete.mp3', voice: VOICE_EN, text: 'Yay! All stars complete!' },
  // Item VOs (15 x 2 languages = 30)
  ...ITEM_SCRIPTS.flatMap((item) => [
    { relPath: `vo/id/${item.id}.mp3`, voice: VOICE_ID, text: item.idText },
    { relPath: `vo/en/${item.id}.mp3`, voice: VOICE_EN, text: item.enText },
  ]),
];

function main() {
  console.log(`[generate-vo-tts] Generating ${jobs.length} spoken VO files via edge-tts...`);
  let ok = 0;
  let failed = 0;

  for (const job of jobs) {
    const outPath = path.join(RAW_DIR, job.relPath);
    if (fs.existsSync(outPath) && fs.statSync(outPath).size > 2000) {
      ok += 1;
      console.log(`[SKIP] ${job.relPath} (already exists)`);
      continue;
    }
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    let success = false;
    let lastErr = '';
    for (let attempt = 1; attempt <= 3; attempt += 1) {
      try {
        execFileSync(
          EDGE_TTS_BIN,
          [
            '--voice',
            job.voice,
            '--rate=-6%',
            '--text',
            job.text,
            '--write-media',
            outPath,
          ],
          { stdio: 'pipe' },
        );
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

  console.log(`[generate-vo-tts] Done — ${ok}/${jobs.length} generated, ${failed} failed.`);
  if (failed > 0) process.exit(1);
}

main();
