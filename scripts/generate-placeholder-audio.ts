import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const OUT_ROOT = path.resolve(process.cwd(), 'public/assets/audio');

interface ToneSpec {
  relPath: string;
  duration: number;
  expr: string;
}

function ensureDir(filePath: string) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function renderMp3({ relPath, duration, expr }: ToneSpec) {
  const outFile = path.join(OUT_ROOT, relPath);
  ensureDir(outFile);
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-v',
      'error',
      '-f',
      'lavfi',
      '-i',
      `aevalsrc=${expr}:s=22050:d=${duration}`,
      '-af',
      `afade=t=in:st=0:d=0.04,afade=t=out:st=${Math.max(0.05, duration - 0.12).toFixed(2)}:d=0.12,alimiter=limit=0.7`,
      '-ac',
      '1',
      '-ar',
      '22050',
      '-b:a',
      '64k',
      outFile,
    ],
    { stdio: 'pipe' },
  );
}

const sfxSpecs: ToneSpec[] = [
  // Animals
  {
    relPath: 'sfx/cat.mp3',
    duration: 1.6,
    expr: `'0.32*(between(t,0.05,0.65)*sin(2*PI*(520+260*sin(PI*(t-0.05)/0.6))*t)*sin(PI*(t-0.05)/0.6)+between(t,0.85,1.45)*sin(2*PI*(550+280*sin(PI*(t-0.85)/0.6))*t)*sin(PI*(t-0.85)/0.6))'`,
  },
  {
    relPath: 'sfx/dog.mp3',
    duration: 1.5,
    expr: `'0.35*(between(t,0.1,0.32)*sin(2*PI*(240-70*(t-0.1)/0.22)*t)+between(t,0.55,0.77)*sin(2*PI*(260-80*(t-0.55)/0.22)*t)+between(t,1.0,1.22)*sin(2*PI*(250-75*(t-1.0)/0.22)*t))'`,
  },
  {
    relPath: 'sfx/rooster.mp3',
    duration: 1.8,
    expr: `'0.30*(between(t,0.05,0.28)*sin(2*PI*523*t)+between(t,0.32,0.55)*sin(2*PI*659*t)+between(t,0.6,0.85)*sin(2*PI*784*t)+between(t,0.9,1.6)*sin(2*PI*(920-180*(t-0.9)/0.7)*t)*sin(PI*(t-0.9)/0.7))'`,
  },
  {
    relPath: 'sfx/cow.mp3',
    duration: 2.0,
    expr: `'0.32*(0.7*sin(2*PI*(165+25*sin(PI*t/2.0))*t)+0.3*sin(4*PI*(165+25*sin(PI*t/2.0))*t))*sin(PI*t/2.0)'`,
  },
  {
    relPath: 'sfx/duck.mp3',
    duration: 1.6,
    expr: `'0.30*(between(t,0.1,0.32)*sin(2*PI*(390-90*(t-0.1)/0.22)*t)+between(t,0.5,0.72)*sin(2*PI*(410-100*(t-0.5)/0.22)*t)+between(t,0.9,1.15)*sin(2*PI*(385-95*(t-0.9)/0.25)*t))'`,
  },
  // Vehicles
  {
    relPath: 'sfx/car.mp3',
    duration: 1.6,
    expr: `'0.28*(between(t,0.1,0.35)*(sin(2*PI*440*t)+0.5*sin(2*PI*554*t))+between(t,0.5,0.8)*(sin(2*PI*440*t)+0.5*sin(2*PI*554*t))+between(t,0.9,1.5)*0.25*sin(2*PI*110*t))'`,
  },
  {
    relPath: 'sfx/train.mp3',
    duration: 1.9,
    expr: `'0.28*(between(t,0.08,0.5)*(sin(2*PI*349*t)+0.7*sin(2*PI*440*t))+between(t,0.65,1.15)*(sin(2*PI*349*t)+0.7*sin(2*PI*440*t))+between(t,1.25,1.75)*0.4*(0.5+0.5*sin(2*PI*8*t))*sin(2*PI*180*t))'`,
  },
  {
    relPath: 'sfx/airplane.mp3',
    duration: 2.0,
    expr: `'0.25*(sin(2*PI*(220+190*sin(PI*t/2.0))*t)+0.4*sin(2*PI*(440+380*sin(PI*t/2.0))*t))*sin(PI*t/2.0)'`,
  },
  {
    relPath: 'sfx/motorcycle.mp3',
    duration: 1.7,
    expr: `'0.30*(0.65+0.35*sin(2*PI*12*t))*sin(2*PI*(120+80*sin(PI*t/1.7))*t)*sin(PI*t/1.7)'`,
  },
  {
    relPath: 'sfx/ambulance.mp3',
    duration: 1.8,
    expr: `'0.26*(between(t,0.05,0.45)*sin(2*PI*660*t)+between(t,0.45,0.85)*sin(2*PI*520*t)+between(t,0.9,1.3)*sin(2*PI*660*t)+between(t,1.3,1.7)*sin(2*PI*520*t))'`,
  },
  // Home & Nature
  {
    relPath: 'sfx/rain.mp3',
    duration: 2.0,
    expr: `'0.24*(0.45*sin(2*PI*1200*t)*pow(max(0,sin(2*PI*7*t)),8)+0.35*sin(2*PI*900*t)*pow(max(0,sin(2*PI*11*t+1.2)),10)+0.35*sin(2*PI*1500*t)*pow(max(0,sin(2*PI*5*t+2.1)),12))'`,
  },
  {
    relPath: 'sfx/doorbell.mp3',
    duration: 1.7,
    expr: `'0.35*(between(t,0.05,0.85)*sin(2*PI*659.25*t)*exp(-3*(t-0.05))+between(t,0.65,1.65)*sin(2*PI*523.25*t)*exp(-2.4*(t-0.65)))'`,
  },
  {
    relPath: 'sfx/alarm_clock.mp3',
    duration: 1.7,
    expr: `'0.28*(between(t,0.05,0.75)*sin(2*PI*880*t)*(0.5+0.5*sin(2*PI*18*t))+between(t,0.9,1.6)*sin(2*PI*880*t)*(0.5+0.5*sin(2*PI*18*t)))'`,
  },
  {
    relPath: 'sfx/telephone.mp3',
    duration: 1.7,
    expr: `'0.26*(between(t,0.05,0.65)*(sin(2*PI*440*t)+sin(2*PI*480*t))+between(t,0.95,1.55)*(sin(2*PI*440*t)+sin(2*PI*480*t)))'`,
  },
  {
    relPath: 'sfx/ocean_waves.mp3',
    duration: 2.2,
    expr: `'0.24*(sin(2*PI*190*t)+0.5*sin(2*PI*285*t)+0.3*sin(2*PI*410*t))*(0.35+0.65*pow(sin(PI*t/2.2),2))'`,
  },
];

const systemSpecs: ToneSpec[] = [
  {
    relPath: 'system/correct.mp3',
    duration: 0.9,
    expr: `'0.34*(between(t,0.0,0.22)*sin(2*PI*523.25*t)*exp(-3*t)+between(t,0.16,0.42)*sin(2*PI*659.25*t)*exp(-3*(t-0.16))+between(t,0.32,0.88)*sin(2*PI*783.99*t)*exp(-3*(t-0.32)))'`,
  },
  {
    relPath: 'system/wrong_soft.mp3',
    duration: 0.5,
    expr: `'0.28*sin(2*PI*(310-90*t/0.5)*t)*sin(PI*t/0.5)'`,
  },
  {
    relPath: 'system/round_complete.mp3',
    duration: 1.6,
    expr: `'0.32*(between(t,0.0,0.25)*sin(2*PI*523.25*t)+between(t,0.2,0.45)*sin(2*PI*659.25*t)+between(t,0.4,0.65)*sin(2*PI*783.99*t)+between(t,0.6,1.55)*(sin(2*PI*1046.5*t)+0.4*sin(2*PI*659.25*t))*exp(-1.8*(t-0.6)))'`,
  },
  {
    relPath: 'system/ui_tap.mp3',
    duration: 0.14,
    expr: `'0.22*sin(2*PI*620*t)*exp(-22*t)'`,
  },
  {
    relPath: 'system/id/prompt_guess.mp3',
    duration: 0.65,
    expr: `'0.24*(between(t,0.0,0.28)*sin(2*PI*494*t)*exp(-4*t)+between(t,0.24,0.62)*sin(2*PI*659*t)*exp(-4*(t-0.24)))'`,
  },
  {
    relPath: 'system/en/prompt_guess.mp3',
    duration: 0.65,
    expr: `'0.24*(between(t,0.0,0.28)*sin(2*PI*523*t)*exp(-4*t)+between(t,0.24,0.62)*sin(2*PI*698*t)*exp(-4*(t-0.24)))'`,
  },
  {
    relPath: 'system/id/try_again.mp3',
    duration: 0.6,
    expr: `'0.24*(between(t,0.0,0.28)*sin(2*PI*392*t)*exp(-4*t)+between(t,0.25,0.58)*sin(2*PI*494*t)*exp(-4*(t-0.25)))'`,
  },
  {
    relPath: 'system/en/try_again.mp3',
    duration: 0.6,
    expr: `'0.24*(between(t,0.0,0.28)*sin(2*PI*440*t)*exp(-4*t)+between(t,0.25,0.58)*sin(2*PI*523*t)*exp(-4*(t-0.25)))'`,
  },
  {
    relPath: 'system/id/round_complete.mp3',
    duration: 1.1,
    expr: `'0.26*(between(t,0.0,0.3)*sin(2*PI*587*t)*exp(-3*t)+between(t,0.25,0.55)*sin(2*PI*784*t)*exp(-3*(t-0.25))+between(t,0.5,1.08)*sin(2*PI*988*t)*exp(-2.6*(t-0.5)))'`,
  },
  {
    relPath: 'system/en/round_complete.mp3',
    duration: 1.1,
    expr: `'0.26*(between(t,0.0,0.3)*sin(2*PI*659*t)*exp(-3*t)+between(t,0.25,0.55)*sin(2*PI*880*t)*exp(-3*(t-0.25))+between(t,0.5,1.08)*sin(2*PI*1047*t)*exp(-2.6*(t-0.5)))'`,
  },
];

const itemIds = [
  'cat',
  'dog',
  'rooster',
  'cow',
  'duck',
  'car',
  'train',
  'airplane',
  'motorcycle',
  'ambulance',
  'rain',
  'doorbell',
  'alarm_clock',
  'telephone',
  'ocean_waves',
];

const voSpecs: ToneSpec[] = itemIds.flatMap((id, idx) => {
  const base = 392 + (idx % 7) * 44;
  return [
    {
      relPath: `vo/id/${id}.mp3`,
      duration: 0.9,
      expr: `'0.24*(between(t,0.0,0.36)*sin(2*PI*${base}*t)*exp(-3.5*t)+between(t,0.32,0.85)*sin(2*PI*${Math.round(base * 1.25)}*t)*exp(-3*(t-0.32)))'`,
    },
    {
      relPath: `vo/en/${id}.mp3`,
      duration: 0.95,
      expr: `'0.24*(between(t,0.0,0.26)*sin(2*PI*${base}*t)*exp(-4*t)+between(t,0.24,0.52)*sin(2*PI*${Math.round(base * 1.25)}*t)*exp(-4*(t-0.24))+between(t,0.5,0.92)*sin(2*PI*${Math.round(base * 1.5)}*t)*exp(-3.2*(t-0.5)))'`,
    },
  ];
});

const allSpecs = [...sfxSpecs, ...systemSpecs, ...voSpecs];
console.log(`[generate-placeholder-audio] Generating ${allSpecs.length} MP3 files...`);
for (const spec of allSpecs) {
  renderMp3(spec);
}
console.log(`[generate-placeholder-audio] Done.`);
